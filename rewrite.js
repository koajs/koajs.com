#!/usr/bin/env node

/**
 * Module dependencies.
 */

const { log } = require('node:console')
const stdin = require('stdin')

// rewrite

stdin(str => log(links(str)))

/**
 * Fix links so they target anchors.
 */

function links(str) {
  const context = str.replaceAll('context.md', '#context')
  const request = context.replaceAll('request.md', '#request')
  const response = request.replaceAll('response.md', '#response')
  return response
}
