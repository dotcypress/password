const { createServer } = require('http')
const { parse } = require('url')
const { join } = require('path')
const next = require('next')

const app = next({ dev: process.env.NODE_ENV !== 'production' })
const handle = app.getRequestHandler()

app.prepare().then(() => {
  createServer((req, res) => {
    const parsedUrl = parse(req.url, true)
    if (parsedUrl.pathname === '/sw.js') {
      res.setHeader('Service-Worker-Allowed', '/')
      res.setHeader('Cache-Control', 'no-cache')
      res.setHeader('Content-Type', 'application/javascript')
      app.serveStatic(req, res, join(__dirname, 'static', 'sw.js'))
    } else {
      handle(req, res, parsedUrl)
    }
  }).listen(process.env.PORT || 3000)
})
