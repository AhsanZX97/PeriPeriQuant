import { readFile, unlink } from 'node:fs/promises'
import type { VercelRequest, VercelResponse } from '@vercel/node'
import formidable from 'formidable'

const RATE_WINDOW_MS = 24 * 60 * 60 * 1000

type Bucket = Map<string, number[]>

function getBucket(): Bucket {
  const g = globalThis as typeof globalThis & { __pppCvUploads?: Bucket }
  if (!g.__pppCvUploads) g.__pppCvUploads = new Map()
  return g.__pppCvUploads
}

function allowUpload(ip: string, max: number): boolean {
  const now = Date.now()
  const bucket = getBucket()
  const prev = bucket.get(ip) ?? []
  const kept = prev.filter((t) => now - t < RATE_WINDOW_MS)
  if (kept.length >= max) return false
  kept.push(now)
  bucket.set(ip, kept)
  return true
}

function clientIp(req: VercelRequest): string {
  const xf = req.headers['x-forwarded-for']
  const raw =
    typeof xf === 'string'
      ? xf.split(',')[0]?.trim()
      : Array.isArray(xf)
        ? xf[0]?.split(',')[0]?.trim()
        : ''
  return raw || req.socket?.remoteAddress || 'unknown'
}

function isPdfBuffer(buf: Buffer): boolean {
  if (!buf || buf.length < 5) return false
  return buf.subarray(0, 5).toString('utf8') === '%PDF-'
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  if (req.method !== 'POST') {
    res.status(405).setHeader('Allow', 'POST').send('Method Not Allowed')
    return
  }

  const webhook = process.env.DISCORD_WEBHOOK_URL
  if (!webhook) {
    res.status(500).send('Server not configured (missing DISCORD_WEBHOOK_URL)')
    return
  }

  const maxSize = Number(process.env.CV_MAX_FILE_SIZE_BYTES ?? 5 * 1024 * 1024)
  const maxPerDay = Number(process.env.CV_MAX_UPLOADS_PER_DAY ?? 3)

  const form = formidable({
    maxFileSize: maxSize,
    maxFiles: 1,
    allowEmptyFiles: false,
  })

  let files: formidable.Files
  try {
    ;[, files] = await form.parse(req)
  } catch (e) {
    const msg = e instanceof Error ? e.message : ''
    if (/max file size|maxFileSize/i.test(msg)) {
      res.status(413).send('File too large')
      return
    }
    res.status(400).send('Invalid upload')
    return
  }

  const cvField = files.cv
  const first = Array.isArray(cvField) ? cvField[0] : cvField
  if (!first) {
    res.status(400).send('Missing cv file')
    return
  }

  const originalFilename = first.originalFilename ?? 'cv.pdf'
  const mimetype = first.mimetype ?? ''

  if (
    mimetype !== 'application/pdf' ||
    !originalFilename.toLowerCase().endsWith('.pdf')
  ) {
    await unlink(first.filepath).catch(() => {})
    res.status(415).send('PDF only')
    return
  }

  let buffer: Buffer
  try {
    buffer = await readFile(first.filepath)
  } finally {
    await unlink(first.filepath).catch(() => {})
  }

  if (!isPdfBuffer(buffer)) {
    res.status(415).send('PDF only')
    return
  }

  const ip = clientIp(req)
  if (!allowUpload(ip, maxPerDay)) {
    res.status(429).send('Rate limit exceeded. Try again tomorrow.')
    return
  }

  const content = [
    '**New CV received**',
    `- file: \`${originalFilename}\` (${buffer.length} bytes)`,
  ].join('\n')

  const fd = new FormData()
  fd.append('payload_json', JSON.stringify({ content }))
  fd.append(
    'files[0]',
    new Blob([buffer], { type: 'application/pdf' }),
    originalFilename,
  )

  const r = await fetch(webhook, { method: 'POST', body: fd })
  if (!r.ok) {
    const text = await r.text().catch(() => '')
    res.status(502).send(text || 'Discord webhook failed')
    return
  }

  res.status(204).end()
}
