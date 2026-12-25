const searchDialog = document.querySelector('#search')
const searchToggle = document.querySelector('#search-toggle')
const searchInput = searchDialog.querySelector('input')
const searchStatus = searchDialog.querySelector('output')
const searchResults = document.querySelector('#search-results')
const rowTemplate = document.querySelector('#search-row').content.firstElementChild
const headings = 'h1, h2, h3, h4, h5, h6'
const sections = indexSections()
const menuLinks = document.querySelectorAll('#menu li a')
const menuIds = new Set(Array.from(menuLinks, link => link.hash.slice(1)))
const quickLinks = sections.filter(({ heading }) => menuIds.has(heading.id)).slice(0, 3)
let activeResult

function indexSections() {
  const nodes = document.querySelectorAll(`.content > :is(${headings})`)
  const counts = new Map()
  nodes.forEach(({ textContent }) => {
    const count = counts.get(textContent) || 0
    counts.set(textContent, count + 1)
  })
  const indexed = Array.from(nodes, heading => {
    const duplicate = counts.get(heading.textContent) > 1
    const section = readSection(heading, duplicate)
    return section
  })
  return indexed
}

function readSection(heading, duplicate) {
  const parent = duplicate && heading.closest('.content').querySelector('h1')
  const label = parent ? parent.textContent + ' ' + heading.textContent : heading.textContent
  const title = label.toLowerCase()
  let content = ''
  const blocks = Array.from(sectionNodes(heading), node => {
    const source = node.dataset.runkitSource ?? node.innerText
    const text = source.trim().replaceAll(/\s+/gu, ' ')
    const needsSpace = content && text
    if (needsSpace) content += ' '
    content += text
    const { length: end } = content
    const block = { node, end }
    return block
  })
  const lower = title + ' ' + content.toLowerCase()
  const section = { heading, title, label, content, lower, blocks }
  return section
}

function* sectionNodes(heading) {
  let node = heading.nextElementSibling
  while (node && !node.matches(headings)) {
    if (node.matches('ul, ol')) yield* node.children
    else if (!node.matches('script, style')) yield node
    node = node.nextElementSibling
  }
}

function openSearch() {
  showMatches()
  searchDialog.showModal()
  searchInput.select()
}

function showMatches() {
  const text = searchInput.value.trim().replace(/^"(.+)"$/u, '$1')
  const query = text.toLowerCase().replaceAll(/\s+/gu, ' ')
  const matches = findSections(query)
  const rows = matches.map((section, index) => searchResult(section, query, index))
  searchStatus.textContent = resultLabel(query, rows.length)
  searchResults.replaceChildren(...rows)
  searchResults.parentElement.scrollTop = 0
  selectResult(rows[0])
}

function findSections(query) {
  if (!query) return quickLinks
  const matches = sections.filter(section => section.lower.includes(query))
  const ranked = matches.toSorted((a, b) => rank(a.title, query) - rank(b.title, query))
  return ranked
}

function rank(title, query) {
  if (title === query) return 0
  if (title.includes(query)) return 1
  return 2
}

function searchResult(section, query, index) {
  const { label, content } = section
  const row = rowTemplate.cloneNode(true)
  const match = content.toLowerCase().indexOf(query)
  const start = content.lastIndexOf(' ', match - 24) + 1
  row.id = 'search-option-' + index
  highlightMatches(row.querySelector('span'), label, query)
  highlightMatches(row.querySelector('small'), content.slice(start, start + 200), query)
  row.addEventListener('pointermove', () => selectResult(row))
  row.addEventListener('mousedown', event => event.preventDefault())
  row.addEventListener('click', () => openResult(section, query, match))
  return row
}

function openResult({ heading, title, blocks }, query, match) {
  searchDialog.close()
  const bodyMatch = match >= 0 && !title.includes(query)
  const block = bodyMatch && blocks.find(({ end }) => end > match)
  const target = block ? block.node : heading
  if (target.tabIndex < 0) target.tabIndex = -1
  target.focus({ preventScroll: true })
  target.scrollIntoView()
}

function highlightMatches(element, text, query) {
  if (!query) {
    element.textContent = text
    return
  }
  const parts = text.toLowerCase().split(query)
  let start = 0
  parts.forEach((part, index) => {
    const end = start + part.length
    element.append(text.slice(start, end))
    const last = index === parts.length - 1
    if (last) return
    const mark = document.createElement('mark')
    start = end + query.length
    mark.textContent = text.slice(end, start)
    element.append(mark)
  })
}

function selectResult(row) {
  if (activeResult === row) return
  activeResult?.setAttribute('aria-selected', 'false')
  activeResult = row
  if (row) {
    row.setAttribute('aria-selected', 'true')
    searchInput.setAttribute('aria-activedescendant', row.id)
  } else {
    searchInput.removeAttribute('aria-activedescendant')
  }
}

function resultLabel(query, count) {
  if (!query) return 'Quick links'
  if (!count) return 'No results found.'
  const label = count === 1 ? '1 result' : count + ' results'
  return label
}

searchToggle.hidden = false
searchToggle.addEventListener('click', openSearch)
searchInput.addEventListener('input', showMatches)
searchInput.addEventListener('keydown', event => {
  const handled = ['Enter', 'ArrowDown', 'ArrowUp'].includes(event.key)
  const skip = event.isComposing || !handled
  if (skip) return
  event.preventDefault()
  if (!activeResult) return
  if (event.key === 'Enter') {
    activeResult.click()
    return
  }
  const next =
    event.key === 'ArrowDown'
      ? activeResult.nextElementSibling
      : activeResult.previousElementSibling
  if (!next) return
  selectResult(next)
  next.scrollIntoView({ block: 'nearest' })
})

document.addEventListener('keydown', event => {
  const modified = event.altKey || event.ctrlKey || event.metaKey
  const editing = event.target.closest('input, textarea, select, [contenteditable]')
  const skip = event.key !== '/' || modified || editing || searchDialog.open
  if (skip) return
  event.preventDefault()
  openSearch()
})
