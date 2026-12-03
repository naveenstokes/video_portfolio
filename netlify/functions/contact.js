import { handleContactRequest } from '../../server/contactHandler.js'

export async function handler(event) {
  let body = null
  if (event.body) {
    try {
      body = JSON.parse(event.body)
    } catch {
      body = null
    }
  }

  const headers = event.headers || {}
  const forwarded = headers['x-forwarded-for'] || headers['x-nf-client-connection-ip'] || ''
  const ip = typeof forwarded === 'string' && forwarded ? forwarded.split(',')[0].trim() : 'unknown'

  const result = await handleContactRequest({
    method: event.httpMethod,
    body,
    ip,
    env: process.env,
  })

  return {
    statusCode: result.status,
    headers: {
      'Content-Type': 'application/json',
      ...(result.headers || {}),
    },
    body: JSON.stringify(result.body),
  }
}
