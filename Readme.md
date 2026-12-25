# Koajs.com

The Koa website.

## Contributing

**We store documentation in the koajs/koa repo** so that they are versioned along with the changes, if you'd like to contribute to the documentation please
edit the markdown files in the [koa](https://github.com/koajs/koa/tree/master/docs)
repository.

## Translation

### Chinese

Maintained by [印记中文翻译团队](https://docschina.org/)，any updates, please submit pull request to this [repository](https://github.com/docschina/koa)

## Building

Use Node.js 22.18 or newer. Run `npm install` and `npm run dev` to preview the checked-in site at
[localhost on port 8000](http://127.0.0.1:8000/). Set `PORT` to use a different port.
Run `make -j4` after editing the Pug template, then refresh the page.

To build the site run:

```
$ npm install
$ make -j4
$ open index.html
```

## Checks

Run `npm run validate` to check lint and formatting. Warnings and unused lint
directives fail the check. The [Oxlint rules](./oxlint.config.mts) limit functions
to 20 lines of code, 15 statements, 3 parameters and a complexity score of 8.
Blank lines and comments don't count toward the line limit.

Use `npm run lint:fix` and `npm run format` to apply fixes locally.

`npm install` runs `npm run setup` to install the pre-commit hook. Setup preserves
existing hooks and custom Git hook paths. The hook requires all tracked edits to
be staged, then runs `npm run validate`. Pull requests to `gh-pages` run the same checks.
