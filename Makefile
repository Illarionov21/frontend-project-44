install: # установить зависимости
	composer install
	npm install
lint:
	npx oxlint
lint-fix:
	npx oxfmt
brain-games:
	node bin/brain-games.js
publish:
	npm publish --dry-run