document.addEventListener(
  'click',
  ({ target }) => {
    if (target.nodeName !== 'A') return
    const { textContent: name, href } = target
    window.analytics.track('Click', { name, href })
  },
  true
)
