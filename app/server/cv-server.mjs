import 'dotenv/config'
import express from 'express'
import multer from 'multer'

const HP_FIELD = 'company_site'
const STARTED_FIELD = 'cv_form_started_at'

const PORT = Number(process.env.CV_SERVER_PORT ?? 4174)
const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL ?? ''

const MAX_FILE_SIZE_BYTES = Number(process.env.CV_MAX_FILE_SIZE_BYTES ?? 5 * 1024 * 1024)
const MAX_UPLOADS_PER_DAY = Number(process.env.CV_MAX_UPLOADS_PER_DAY ?? 3)
const MIN_SUBMIT_MS = Number(process.env.CV_MIN_SUBMIT_MS ?? 2500)
const MAX_FORM_AGE_MS = Number(process.env.CV_MAX_FORM_AGE_MS ?? 60 * 60 * 1000)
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

function safeIp(req) {
  const ip =
    (req.headers['x-forwarded-for']?.toString().split(',')[0]?.trim()) ||
    req.ip ||
    ''
  return ip
}

function hasReasonableUserAgent(req) {
  const ua = String(req.headers['user-agent'] ?? '').trim()
  return ua.length >= 12
}

function parseStartedAt(raw) {
  if (raw === undefined || raw === '') return null
  const n = Number(raw)
  if (!Number.isFinite(n)) return null
  if (n < 1_000_000_000_000 || n > 9_999_999_999_999) return null
  return n
}

function bodyStr(body, key) {
  const v = body?.[key]
  if (Array.isArray(v)) return v[0]
  return v
}

function freeGuardsOk(req, now) {
  if (!hasReasonableUserAgent(req)) return false
  const hp = String(bodyStr(req.body, HP_FIELD) ?? '').trim()
  if (hp !== '') return false
  const started = parseStartedAt(bodyStr(req.body, STARTED_FIELD))
  if (started === null) return false
  const elapsed = now - started
  if (elapsed < MIN_SUBMIT_MS) return false
  if (elapsed > MAX_FORM_AGE_MS) return false
  return true
}

if (!DISCORD_WEBHOOK_URL) {
  // Intentionally not throwing: local UI/tests can run without webhook.
}

const app = express()

app.disable('x-powered-by')

const uploadAny = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: MAX_FILE_SIZE_BYTES, files: 4, fieldSize: 4096 },
}).any()

function isPdfBuffer(buffer) {
  if (!buffer || buffer.length < 5) return false
  return buffer.subarray(0, 5).toString('utf8') === '%PDF-'
}

app.post('/api/cv', (req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  const ct = String(req.headers['content-type'] ?? '')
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
    if (Number.isFinite(cl) && cl > MAX_FILE_SIZE_BYTES + 2_000_000) {
      res.status(413).send('Payload too large')
      return
    }
  }
  next()
})

app.post('/api/cv', (req, res, next) => {
  uploadAny(req, res, (err) => {
    if (err) {
      if (err.code === 'LIMIT_FILE_SIZE') {
        res.status(413).send('File too large')
        return
      }
      res.status(400).send('Upload failed')
      return
    }
    next()
  })
})

app.post('/api/cv', async (req, res) => {
  if (!DISCORD_WEBHOOK_URL) {
    return res.status(500).send('Server not configured (missing DISCORD_WEBHOOK_URL)')
  }

  const now = Date.now()
  if (!freeGuardsOk(req, now)) {
    return res.status(400).send('Invalid request')
  }

  const parts = req.files ?? []
  const extraFile = parts.some((f) => f.fieldname !== 'cv')
  if (extraFile) {
    return res.status(400).send('Invalid request')
  }
  const cvParts = parts.filter((f) => f.fieldname === 'cv')
  if (cvParts.length !== 1) {
    return res.status(400).send('Missing cv file')
  }

  const file = cvParts[0]
  if (!file.buffer) {
    return res.status(400).send('Missing cv file')
  }

  const isPdf =
    file.mimetype === 'application/pdf' &&
    (file.originalname?.toLowerCase().endsWith('.pdf') ?? false) &&
    isPdfBuffer(file.buffer)

  if (!isPdf) return res.status(415).send('PDF only')

  const ip = safeIp(req)
  if (!allowUpload(ip, MAX_UPLOADS_PER_DAY)) {
    return res.status(429).send('Rate limit exceeded. Try again tomorrow.')
  }

  const safeName = file.originalname || 'cv.pdf'
  const content = [
    '**New CV received**',
    `- file: \`${safeName}\` (${file.size} bytes)`,
  ].join('\n')

  const form = new FormData()
  form.append('payload_json', JSON.stringify({ content }))
  form.append(
    'files[0]',
    new Blob([file.buffer], { type: 'application/pdf' }),
    safeName,
  )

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
