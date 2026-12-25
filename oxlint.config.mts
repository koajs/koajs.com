import { defineConfig, type OxlintConfig } from 'oxlint'
import legibility from 'oxlint-plugin-legibility'

type Rule<T> = ['error', T]

const { jsPlugins, rules: strictRules } = legibility.configs.agentStrict
const plugins: OxlintConfig['plugins'] = [
  'oxc',
  'unicorn',
  'typescript',
  'import',
  'node',
  'promise'
]
const options = { denyWarnings: true, reportUnusedDisableDirectives: 'error' } as const
const categories = {
  correctness: 'error',
  suspicious: 'error',
  pedantic: 'error',
  perf: 'error'
} as const

const complexity: Rule<number> = ['error', 8]
const maxDepth: Rule<number> = ['error', 2]
const maxCallbacks: Rule<number> = ['error', 2]
const maxParameters: Rule<number> = ['error', 3]
const maxStatements: Rule<number> = ['error', 15]
const functionLines = { max: 20, skipBlankLines: true, skipComments: true, IIFEs: true }
const maxFunctionLines: Rule<typeof functionLines> = ['error', functionLines]
const unused = { args: 'all', caughtErrors: 'all', ignoreRestSiblings: false } as const
const noUnusedVars: Rule<typeof unused> = ['error', unused]
const noUseBeforeDefine: Rule<{ functions: false }> = ['error', { functions: false }]
const noReturnAssign: Rule<'always'> = ['error', 'always']
const oneVar: Rule<'never'> = ['error', 'never']

const rules: OxlintConfig['rules'] = {
  ...strictRules,
  complexity,
  'max-depth': maxDepth,
  'max-lines-per-function': maxFunctionLines,
  'max-nested-callbacks': maxCallbacks,
  'max-params': maxParameters,
  'max-statements': maxStatements,
  'no-unused-vars': noUnusedVars,
  'no-use-before-define': noUseBeforeDefine,
  'no-return-assign': noReturnAssign,
  'one-var': oneVar,
  eqeqeq: 'error',
  'no-alert': 'error',
  'no-console': 'error',
  'no-empty': 'error',
  'no-empty-function': 'error',
  'no-implicit-coercion': 'error',
  'no-multi-assign': 'error',
  'no-nested-ternary': 'error',
  'no-new-func': 'error',
  'no-param-reassign': 'error',
  'no-script-url': 'error',
  'no-sequences': 'error',
  'no-undef': 'error',
  'no-var': 'error',
  'prefer-const': 'error',
  'import/no-cycle': 'error',
  'import/no-duplicates': 'error',
  'import/no-dynamic-require': 'error',
  'import/no-mutable-exports': 'error',
  'node/global-require': 'error',
  'node/handle-callback-err': 'error',
  'node/no-new-require': 'error',
  'node/no-path-concat': 'error',
  'promise/catch-or-return': 'error',
  'promise/no-nesting': 'error',
  'promise/no-return-wrap': 'error',
  'promise/param-names': 'error',
  'typescript/no-explicit-any': 'error',
  'typescript/no-non-null-assertion': 'error',
  'unicorn/no-abusive-eslint-disable': 'error',
  'unicorn/no-document-cookie': 'error',
  'unicorn/prefer-node-protocol': 'error'
}

const node = { node: true }
const browser = { browser: true }
const nodeFiles = ['dev.js', 'rewrite.js', 'pug-options.js', 'scripts/**/*.js']
const browserFiles = ['public/**/*.js', 'stats.js', 'pug-options.js']
const overrides = [
  { files: nodeFiles, env: node },
  { files: browserFiles, env: browser }
]
const ignorePatterns = ['index.html', 'public/icons/**']

export default defineConfig({
  plugins,
  jsPlugins,
  options,
  categories,
  rules,
  overrides,
  ignorePatterns
})
