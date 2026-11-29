// Vercel Serverless Function: ASCII Studio Model Context Protocol (MCP) Remote Endpoint
// Compatible with Claude Desktop, Cursor, Claude Code, Antigravity, and Zed over HTTP/SSE.
// Endpoint URL: https://asciipro.vercel.app/api/mcp (or https://asciipro.vercel.app/mcp)
// Engineered by Saad Khalid (@saadkhalidhere) for ASCII Studio.

import { processJsonRpcMessage, MCP_TOOLS, MCP_RESOURCES } from '../packages/mcp-server/index.js'

const MAX_BODY_BYTES = 6 * 1024 * 1024 // 6 MB cap for base64 image payloads
const RATE_WINDOW_MS = 60_000
const RATE_MAX_REQUESTS = 90
const rateBuckets = new Map()

function checkRateLimit(ip) {
  const now = Date.now()
  let entry = rateBuckets.get(ip)
  if (!entry || now - entry.windowStart >= RATE_WINDOW_MS) {
    entry = { windowStart: now, count: 1 }
    rateBuckets.set(ip, entry)
    // Prune stale buckets occasionally to bound memory
    if (rateBuckets.size > 2000) {
      for (const [key, val] of rateBuckets) {
        if (now - val.windowStart >= RATE_WINDOW_MS) rateBuckets.delete(key)
      }
    }
    return { allowed: true, remaining: RATE_MAX_REQUESTS - 1, resetSec: Math.ceil(RATE_WINDOW_MS / 1000) }
  }
  entry.count += 1
  const remaining = Math.max(0, RATE_MAX_REQUESTS - entry.count)
  const resetSec = Math.max(1, Math.ceil((RATE_WINDOW_MS - (now - entry.windowStart)) / 1000))
  return { allowed: entry.count <= RATE_MAX_REQUESTS, remaining, resetSec }
}

export default async function handler(req, res) {
  // Security & CORS headers for remote AI clients
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('Cross-Origin-Resource-Policy', 'cross-origin')
  res.setHeader('Access-Control-Allow-Origin', '*')
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization, x-session-id, mcp-session-id')

  if (req.method === 'OPTIONS') {
    return res.status(204).end()
  }

  const forwardedFor = req.headers?.['x-forwarded-for']
  const clientIp = (typeof forwardedFor === 'string' ? forwardedFor.split(',')[0].trim() : '') || req.socket?.remoteAddress || 'unknown'
  const rl = checkRateLimit(clientIp)
  res.setHeader('X-RateLimit-Limit', String(RATE_MAX_REQUESTS))
  res.setHeader('X-RateLimit-Remaining', String(rl.remaining))
  if (!rl.allowed) {
    res.setHeader('Retry-After', String(rl.resetSec))
    return res.status(429).json({
      jsonrpc: '2.0',
      id: null,
      error: { code: -32000, message: 'Rate limit exceeded. Please retry shortly.' },
    })
  }

  if (req.method === 'GET') {
    const accept = req.headers?.accept || ''
    if (accept.includes('text/event-stream')) {
      res.setHeader('Content-Type', 'text/event-stream')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('Connection', 'keep-alive')
      res.write(`event: endpoint\ndata: https://asciipro.vercel.app/api/mcp\n\n`)
      return res.end()
    }

    return res.status(200).json({
      name: 'asciipro-mcp-server',
      version: '3.2.0',
      description: 'Production-Grade Model Context Protocol (MCP) Server for ASCII Studio',
      homepage: 'https://asciipro.vercel.app',
      endpoint: 'https://asciipro.vercel.app/api/mcp',
      toolsCount: MCP_TOOLS.length,
      tools: MCP_TOOLS.map((t) => ({ name: t.name, description: t.description })),
      resources: MCP_RESOURCES,
      setup: {
        claude: {
          mcpServers: {
            asciipro: {
              url: 'https://asciipro.vercel.app/api/mcp',
            },
          },
        },
        cursor: {
          mcpServers: {
            asciipro: {
              url: 'https://asciipro.vercel.app/api/mcp',
            },
          },
        },
      },
    })
  }

  if (req.method === 'POST') {
    const contentLen = Number(req.headers?.['content-length'] || 0)
    if (Number.isFinite(contentLen) && contentLen > MAX_BODY_BYTES) {
      return res.status(413).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Payload too large (max 6 MB).' },
      })
    }

    let body = req.body
    if (typeof body === 'string') {
      if (Buffer.byteLength(body, 'utf8') > MAX_BODY_BYTES) {
        return res.status(413).json({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32600, message: 'Payload too large (max 6 MB).' },
        })
      }
      try {
        body = JSON.parse(body)
      } catch {
        return res.status(400).json({
          jsonrpc: '2.0',
          id: null,
          error: { code: -32700, message: 'Parse error: invalid JSON' },
        })
      }
    }

    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return res.status(400).json({
        jsonrpc: '2.0',
        id: null,
        error: { code: -32600, message: 'Invalid Request: expected JSON-RPC object' },
      })
    }

    try {
      // Remote serverless execution: disable local filesystem reads & enforce strict SSRF protections
      const response = await processJsonRpcMessage(body, { allowLocalFiles: false })
      if (!response) {
        return res.status(204).end()
      }
      return res.status(200).json(response)
    } catch {
      return res.status(500).json({
        jsonrpc: '2.0',
        id: body?.id ?? null,
        error: { code: -32603, message: 'Internal server error' },
      })
    }
  }

  return res.status(405).json({ error: 'Method Not Allowed' })
}
