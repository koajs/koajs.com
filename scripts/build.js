const { writeFileSync } = require('node:fs')
const { renderFile } = require('pug')
const options = require('../pug-options.js')

const html = renderFile('views/index.jade', options)
writeFileSync('index.html', html)
