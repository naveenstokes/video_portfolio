import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'
import { handleContactRequest } from './server/contactHandler.js'

function attachContactMiddleware(middlewares, getEnv) {
  middlewares.use('/api/contact', (req, res) => {
    const chunks = []
    let totalBytes = 0
    const MAX_BODY_BYTES = 32 * 1024

    req.on('data', (chunk) => {
      totalBytes += chunk.length
      if (totalBytes <= MAX_BODY_BYTES) {
        chunks.push(chunk)
      }
    })

    req.on('end', async () => {
      if (totalBytes > MAX_BODY_BYTES) {
        res.statusCode = 413
        res.setHeader('Content-Type', 'application/json')
        res.end(JSON.stringify({ ok: false, error: 'Payload too large.' }))
        return
      }

      let parsedBody = null
      const raw = Buffer.concat(chunks).toString('utf8')
      if (raw) {
        try {
          parsedBody = JSON.parse(raw)
        } catch {
          parsedBody = null
        }
      }

      const forwarded = req.headers['x-forwarded-for']
      const ip =
        typeof forwarded === 'string' && forwarded.length > 0
          ? forwarded.split(',')[0].trim()
          : req.socket?.remoteAddress || '127.0.0.1'

      const result = await handleContactRequest({
        method: req.method,
        body: parsedBody,
        ip,
        env: { ...process.env, ...getEnv() },
      })

      res.statusCode = result.status
      res.setHeader('Content-Type', 'application/json')
      Object.entries(result.headers || {}).forEach(([k, v]) => res.setHeader(k, v))
      res.end(JSON.stringify(result.body))
    })

    req.on('error', () => {
      res.statusCode = 400
      res.setHeader('Content-Type', 'application/json')
      res.end(JSON.stringify({ ok: false, error: 'Failed to read request body.' }))
    })
  })
}

function contactApiPlugin() {
  return {
    name: 'contact-api-middleware',
    configureServer(server) {
      attachContactMiddleware(server.middlewares, () =>
        loadEnv(server.config.mode, process.cwd(), '')
      )
    },
    configurePreviewServer(server) {
      attachContactMiddleware(server.middlewares, () =>
        loadEnv(server.config.mode, process.cwd(), '')
      )
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), contactApiPlugin()],
})
