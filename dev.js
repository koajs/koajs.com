const { log } = require('node:console')
const Koa = require('koa')
const serve = require('koa-static')

const app = new Koa()
const port = Number(process.env.PORT || 8000)
const files = serve(__dirname)
const pages = new Set(['/', '/index.html', '/stats.js'])
const asset = /^\/public\/(?:[\w-]+\/)*[\w-]+\.[\w-]+$/u

app.use(async (ctx, next) => {
  const allowed = pages.has(ctx.path) || asset.test(ctx.path)
  if (allowed) await files(ctx, next)
})

const server = app.listen(port, '127.0.0.1', () => {
  log('Koa preview at http://127.0.0.1:' + server.address().port + '/')
})
