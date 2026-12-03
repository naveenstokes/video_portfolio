import { handleContactRequest } from '../server/contactHandler.js'

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for']
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim()
  }
  return req.socket?.remoteAddress || 'unknown'
}

export default async function handler(req, res) {
  let body = req.body
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body)
    } catch {
      body = null
    }
  }

  const result = await handleContactRequest({
    method: req.method,
    body,
    ip: getClientIp(req),
    env: process.env,
  })

  Object.entries(result.headers || {}).forEach(([k, v]) => res.setHeader(k, v))
  res.status(result.status).json(result.body)
}
