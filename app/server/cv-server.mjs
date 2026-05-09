import 'dotenv/config'
import express from 'express'
import multer from 'multer'

const PORT = Number(process.env.CV_SERVER_PORT ?? 4174)
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL ?? ''

const MAX_FILE_SIZE_BYTES = Number(process.env.CV_MAX_FILE_SIZE_BYTES ?? 5 * 1024 * 1024)
const MAX_UPLOADS_PER_DAY = Number(process.env.CV_MAX_UPLOADS_PER_DAY ?? 3)
const RATE_WINDOW_MS = 24 * 60 * 60 * 1000

/** @type {Map<string, number[]>} */
const uploadBuckets = new Map()

function allowUpload(ip, max) {
  const now = Date.now()
  const prev = uploadBuckets.get(ip) ?? []
  const kept = prev.filter((t) => now - t < RATE_WINDOW_MS)
  if (kept.length >= max) return false
  kept.push(now)
  uploadBuckets.set(ip, kept)
  return true
}

if (!DISCORD_WEBHOOK_URL) {
  // Intentionally not throwing: local UI/tests can run without webhook.
  // The endpoint will reject upload attempts until configured.
}

const app = express()

app.disable('x-powered-by')

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES },
})

function isPdfBuffer(buffer) {
  if (!buffer || buffer.length < 5) return false
  return buffer.subarray(0, 5).toString('utf8') === '%PDF-'
}

function safeIp(req) {
  const ip =
    (req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim()) ||
    req.ip ||
    ''
  return ip
}

app.post('/api/cv', upload.single('cv'), async (req, res) => {
  if (!DISCORD_WEBHOOK_URL) {
    return res.status(500).send('Server not configured (missing DISCORD_WEBHOOK_URL)')
  }

  const file = req.file
  if (!file) return res.status(400).send('Missing cv file')

  const isPdf =
    file.mimetype === 'application/pdf' &&
    (file.originalname?.toLowerCase().endsWith('.pdf') ?? false) &&
    isPdfBuffer(file.buffer)

  if (!isPdf) return res.status(415).send('PDF only')

  const ip = safeIp(req)
  if (!allowUpload(ip, MAX_UPLOADS_PER_DAY)) {
    return res.status(429).send('Rate limit exceeded. Try again tomorrow.')
  }

  const content = [
    '**New CV received**',
    `- file: \`${file.originalname}\` (${file.size} bytes)`,
  ].join('\n')

  const form = new FormData()
  form.append('payload_json', JSON.stringify({ content }))
  form.append('files[0]', new Blob([file.buffer], { type: 'application/pdf' }), file.originalname || 'cv.pdf')

  const r = await fetch(DISCORD_WEBHOOK_URL, { method: 'POST', body: form })
  if (!r.ok) {
    const text = await r.text().catch(() => '')
    return res.status(502).send(text || 'Discord webhook failed')
  }

  return res.status(204).end()
})

app.get('/health', (_req, res) => res.status(200).send('ok'))

app.listen(PORT, () => {
  console.log(`[cv-server] listening on http://localhost:${PORT}`)
})

