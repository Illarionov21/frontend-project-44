install: # установить зависимости
	composer install
	npm install
lint:
	npx oxlint
lint-fix:
	npx oxfmt