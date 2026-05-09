import { readFile, unlink } from 'node:fs/promises'
import type { VercelRequest, VercelResponse } from '@vercel/node'
import formidable from 'formidable'

const HP_FIELD = 'company_site'
const STARTED_FIELD = 'cv_form_started_at'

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

function firstField(
  v: string | string[] | undefined,
): string | undefined {
  if (v === undefined) return undefined
  if (Array.isArray(v)) return v[0]
  return v
}

function hasReasonableUserAgent(req: VercelRequest): boolean {
  const ua = (req.headers['user-agent'] ?? '').toString().trim()
  return ua.length >= 12
}

function parseStartedAt(raw: string | undefined): number | null {
  if (raw === undefined || raw === '') return null
  const n = Number(raw)
  if (!Number.isFinite(n)) return null
  if (n < 1_000_000_000_000 || n > 9_999_999_999_999) return null
  return n
}

function freeGuardsOk(
  req: VercelRequest,
  fields: formidable.Fields,
  now: number,
  minSubmitMs: number,
  maxFormAgeMs: number,
): boolean {
  if (!hasReasonableUserAgent(req)) return false
  const hp = (firstField(fields[HP_FIELD]) ?? '').trim()
  if (hp !== '') return false
  const started = parseStartedAt(firstField(fields[STARTED_FIELD]))
  if (started === null) return false
  const elapsed = now - started
  if (elapsed < minSubmitMs) return false
  if (elapsed > maxFormAgeMs) return false
  return true
}

export default async function handler(req: VercelRequest, res: VercelResponse) {
  res.setHeader('X-Content-Type-Options', 'nosniff')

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
  const minSubmitMs = Number(process.env.CV_MIN_SUBMIT_MS ?? 2500)
  const maxFormAgeMs = Number(process.env.CV_MAX_FORM_AGE_MS ?? 60 * 60 * 1000)

  const ct = (req.headers['content-type'] ?? '').toString()
  if (!ct.toLowerCase().includes('multipart/form-data')) {
    res.status(415).send('Expected multipart form data')
    return
  }

  if (!hasReasonableUserAgent(req)) {
    res.status(400).send('Invalid request')
    return
  }

  const clRaw = req.headers['content-length']
  if (clRaw) {
    const cl = Number(clRaw)
    if (Number.isFinite(cl) && cl > maxSize + 2_000_000) {
      res.status(413).send('Payload too large')
      return
    }
  }

  const form = formidable({
    maxFileSize: maxSize,
    maxFiles: 2,
    allowEmptyFiles: false,
  })

  let fields: formidable.Fields
  let files: formidable.Files
  try {
    ;[fields, files] = await form.parse(req)
  } catch (e) {
    const msg = e instanceof Error ? e.message : ''
    if (/max file size|maxFileSize/i.test(msg)) {
      res.status(413).send('File too large')
      return
    }
    res.status(400).send('Invalid upload')
    return
  }

  const now = Date.now()
  if (!freeGuardsOk(req, fields, now, minSubmitMs, maxFormAgeMs)) {
    res.status(400).send('Invalid request')
    return
  }

  const fileKeys = Object.keys(files)
  if (fileKeys.length !== 1 || fileKeys[0] !== 'cv') {
    await Promise.all(
      fileKeys.flatMap((k) => {
        const list = files[k]
        const arr = Array.isArray(list) ? list : list ? [list] : []
        return arr.map((f) => unlink(f.filepath).catch(() => {}))
      }),
    )
    res.status(400).send('Invalid request')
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
