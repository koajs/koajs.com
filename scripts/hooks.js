const { execFileSync, spawnSync } = require('node:child_process')
const { log } = require('node:console')
const { existsSync, mkdirSync, writeFileSync } = require('node:fs')
const { join } = require('node:path')

const hook = `#!/bin/sh
set -eu
if [ -f scripts/pre-commit ]; then
  exec sh scripts/pre-commit
fi
`

function installHook() {
  const ci = process.env.CI === 'true' || process.env.CI === '1'
  if (ci) return
  if (!existsSync('.git')) return
  const config = spawnSync('git', ['config', '--get', 'core.hooksPath'])
  if (config.error) throw config.error
  if (config.status === 0) {
    log('Keeping the configured Git hooks path.')
    return
  }
  if (config.status !== 1) throw new Error('Cannot read core.hooksPath')

  const directory = execFileSync('git', ['rev-parse', '--git-path', 'hooks'], {
    encoding: 'utf8'
  }).trim()
  mkdirSync(directory, { recursive: true })
  writeHook(join(directory, 'pre-commit'))
}

function writeHook(path) {
  try {
    writeFileSync(path, hook, { mode: 0o755, flag: 'wx' })
    log('Installed pre-commit hook.')
  } catch (error) {
    if (error.code !== 'EEXIST') throw error
    log('Keeping the existing pre-commit hook.')
  }
}

installHook()
