const { marked } = require('marked')
const runkitMarker = /^<!--\s*runkit:endpoint.*-->.*$/su
let exampleCount = 0

const filters = { markdown }
module.exports = { filters }

function markdown(text) {
  const renderer = new marked.Renderer()
  let interactive = false

  renderer.heading = renderHeading
  renderer.html = ({ text: html }) => {
    if (runkitMarker.test(html)) interactive = true
    return html
  }

  renderer.code = ({ text: code, lang }) => {
    const example = renderExample(code, lang, interactive)
    interactive = false
    return example
  }

  const output = marked.parse(text, { renderer })
  return output
}

function renderHeading({ depth, text, tokens }) {
  const id = text.toLowerCase().replaceAll(/\W+/gu, '-')
  const title = this.parser.parseInline(tokens)
  const html = `<h${depth} id="${id}">${title}</h${depth}>\n`
  return html
}

function renderExample(code, lang, interactive) {
  const id = `example-${exampleCount}`
  exampleCount += 1
  const escaped = escapeCode(code)
  const script = interactive ? `<script>(${endpoint})("${id}")</script>` : ''
  const language = escapeCode(lang ?? '')
  const html = `<div id = "${id}"><pre><code class = "lang-${language}">${escaped}</code></pre></div>${script}`
  return html
}

function escapeCode(code) {
  const escaped = code.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
  const quoted = escaped.replaceAll('"', '&quot;').replaceAll("'", '&#39;')
  return quoted
}

function endpoint(id, count = 0) {
  if (!window.RunKit) {
    if (count < 20) setTimeout(endpoint, 500, id, count + 1)
    return
  }

  const parent = document.querySelector(`#${id}`)
  const source = parent.textContent
  parent.dataset.runkitSource = source
  parent.replaceChildren()
  window.RunKit.createNotebook({
    element: parent,
    nodeVersion: '8.x.x',
    source,
    mode: 'endpoint'
  })
}
