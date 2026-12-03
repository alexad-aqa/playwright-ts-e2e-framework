# playwright-ts-e2e-framework

## Install

npm ci

npm init playwright@latest

## Spin up the local environment

npm run db:seed # Seed the database
npm run dev # Start local env http://localhost:3000

## Run Codegen

npx playwright codegen http://127.0.0.1:3106/courses # webserver env
npx playwright codegen http://localhost:3000/courses # local env

## Run tests

npx playwright test # loads .env.local (default), make sure the app http://localhost:3000 started manually before

ENV=webserver npx playwright test # loads .env.webserver and automatically starts the app on http://127.0.0.1:3106

ENV=webserver npx playwright test tests/example.spec.ts # Single file
ENV=webserver npx playwright test --headed # Headed
ENV=webserver npx playwright test -g tests/example.spec.ts # headless
ENV=webserver npx playwright test --ui # UI mode:

npx playwright test --grep "@smoke" --list //print all tests with tags
npx playwright test --grep "@smoke" // run tests with tags

## Report

npx playwright show-report
