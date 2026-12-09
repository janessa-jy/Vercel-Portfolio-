import { createServer } from 'http'
import { readFileSync, existsSync, statSync, realpathSync } from 'fs'
import { join, extname, resolve, sep } from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'

const __dirname = dirname(fileURLToPath(import.meta.url))
const PORT = 4173
const DIST = join(__dirname, 'dist')
const DIST_REAL = realpathSync(DIST)

const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.ico': 'image/x-icon',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.woff': 'font/woff',
}

const server = createServer((req, res) => {
  let urlPath = req.url ?? '/'
  // Strip query string and decode percent-encoding
  urlPath = decodeURIComponent(urlPath.split('?')[0])

  let filePath = resolve(DIST_REAL, '.' + urlPath)

  // Reject any path that escapes the dist directory
  if (filePath !== DIST_REAL && !filePath.startsWith(DIST_REAL + sep)) {
    res.writeHead(403, { 'Content-Type': 'text/plain' })
    return res.end('Forbidden')
  }

  // SPA fallback
  if (!existsSync(filePath) || statSync(filePath).isDirectory()) {
    filePath = join(DIST_REAL, 'index.html')
  }

  const ext = extname(filePath).toLowerCase()
  const contentType = MIME[ext] ?? 'application/octet-stream'

  try {
    const content = readFileSync(filePath)
    res.writeHead(200, {
      'Content-Type': contentType,
      'X-Content-Type-Options': 'nosniff',
      'X-Frame-Options': 'DENY',
      'Referrer-Policy': 'strict-origin-when-cross-origin',
      'Cache-Control': 'no-cache',
    })
    res.end(content)
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain' })
    res.end('Not found')
  }
})

server.listen(PORT, '127.0.0.1', () => {
  console.log(`Preview server running at http://localhost:${PORT}`)
})
