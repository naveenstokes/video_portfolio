import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { handleContactRequest } from './server/contactHandler.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DIST_DIR = path.join(__dirname, 'dist')
const ENV_FILE = path.join(__dirname, '.env')

function loadDotEnv(filePath) {
  if (!fs.existsSync(filePath)) return {}
  const parsed = {}
  const lines = fs.readFileSync(filePath, 'utf8').split(/\r?\n/)
  for (const line of lines) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eqIndex = trimmed.indexOf('=')
    if (eqIndex === -1) continue
    const key = trimmed.slice(0, eqIndex).trim()
    let val = trimmed.slice(eqIndex + 1).trim()
    if (
      (val.startsWith('"') && val.endsWith('"')) ||
      (val.startsWith("'") && val.endsWith("'"))
    ) {
      val = val.slice(1, -1)
    }
    parsed[key] = val
  }
  return parsed
}

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp4': 'video/mp4',
  '.json': 'application/json',
}

const PORT = Number(process.env.PORT || 3000)

const server = http.createServer((req, res) => {
  const url = new URL(req.url || '/', `http://${req.headers.host || 'localhost'}`)

  if (url.pathname === '/api/contact') {
    const chunks = []
    let totalBytes = 0
    const MAX_BODY_BYTES = 32 * 1024

    req.on('data', (chunk) => {
      totalBytes += chunk.length
      if (totalBytes <= MAX_BODY_BYTES) chunks.push(chunk)
    })

    req.on('end', async () => {
      if (totalBytes > MAX_BODY_BYTES) {
        res.writeHead(413, { 'Content-Type': 'application/json' })
        res.end(JSON.stringify({ ok: false, error: 'Payload too large.' }))
        return
      }

      let body = null
      const raw = Buffer.concat(chunks).toString('utf8')
      if (raw) {
        try {
          body = JSON.parse(raw)
        } catch {
          body = null
        }
      }

      const forwarded = req.headers['x-forwarded-for']
      const ip =
        typeof forwarded === 'string' && forwarded.length > 0
          ? forwarded.split(',')[0].trim()
          : req.socket?.remoteAddress || '127.0.0.1'

      const env = { ...loadDotEnv(ENV_FILE), ...process.env }
      const result = await handleContactRequest({
        method: req.method,
        body,
        ip,
        env,
      })

      res.writeHead(result.status, {
        'Content-Type': 'application/json',
        ...(result.headers || {}),
      })
      res.end(JSON.stringify(result.body))
    })
    return
  }

  // Static file serving from dist/
  const decodedPath = decodeURIComponent(url.pathname)
  let filePath = path.join(DIST_DIR, decodedPath === '/' ? 'index.html' : decodedPath)
  if (!filePath.startsWith(DIST_DIR) || !fs.existsSync(filePath) || fs.statSync(filePath).isDirectory()) {
    filePath = path.join(DIST_DIR, 'index.html')
  }

  const ext = path.extname(filePath).toLowerCase()
  const mime = MIME_TYPES[ext] || 'application/octet-stream'
  const stat = fs.statSync(filePath)

  if (ext === '.mp4' && req.headers.range) {
    const parts = req.headers.range.replace(/bytes=/, '').split('-')
    const start = parseInt(parts[0], 10)
    const end = parts[1] ? parseInt(parts[1], 10) : stat.size - 1
    res.writeHead(206, {
      'Content-Range': `bytes ${start}-${end}/${stat.size}`,
      'Accept-Ranges': 'bytes',
      'Content-Length': end - start + 1,
      'Content-Type': mime,
    })
    fs.createReadStream(filePath, { start, end }).pipe(res)
    return
  }

  res.writeHead(200, {
    'Content-Length': stat.size,
    'Content-Type': mime,
  })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, () => {
  console.log(`Server running at http://127.0.0.1:${PORT}`)
})
