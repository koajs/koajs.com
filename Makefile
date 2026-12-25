SHELL := /bin/bash
RAW := https://raw.githubusercontent.com/koajs/koa/master/docs/api
DOCS := public/index.md public/context.md public/request.md public/response.md

index.html: views/index.jade scripts/build.js pug-options.js package-lock.json $(DOCS)
	@node scripts/build.js

$(DOCS):
	set -o pipefail; curl -fsSL "$(RAW)/$(@F)" | ./rewrite.js > "$@"

clean:
	$(RM) index.html $(DOCS)

.DELETE_ON_ERROR:
.PHONY: clean
