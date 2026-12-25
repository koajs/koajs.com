#!/usr/bin/env node

const { log } = require('node:console')
const { readFileSync } = require('node:fs')

const markdown = readFileSync(0, 'utf8')
const rewritten = markdown.replaceAll(/(context|request|response)\.md/gu, '#$1')
log(rewritten)
