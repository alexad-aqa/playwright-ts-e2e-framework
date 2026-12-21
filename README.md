# playwright-ts-e2e-framework

[![Playwright Tests](https://github.com/alexad-aqa/playwright-ts-e2e-framework/actions/workflows/playwright.yml/badge.svg?branch=main)](https://github.com/alexad-aqa/playwright-ts-e2e-framework/actions/workflows/playwright.yml)
[![Test report](https://img.shields.io/badge/report-GitHub%20Pages-blue)](https://alexad-aqa.github.io/playwright-ts-e2e-framework/)

End-to-end tests for [dojo.lms.lite](https://github.com/alexad-aqa/dojo.lms.lite), built with Playwright and TypeScript.

## Install

```bash
npm init playwright-seed
```

## Spin up the local environment

Run these in the app repo (`dojo.lms.lite`):

```bash
npm run db:seed   # Seed the database
npm run dev       # Start the app at http://localhost:3000
```

## Run Codegen

```bash
# Local env
npx playwright codegen http://localhost:3000/courses

# Webserver env
npx playwright codegen http://127.0.0.1:3106/courses
```

## Run tests

### Environments

| Command                             | Loads                  | App                                              |
| ----------------------------------- | ---------------------- | ------------------------------------------------ |
| `npx playwright test`               | `.env.local` (default) | Start it manually first at http://localhost:3000 |
| `ENV=webserver npx playwright test` | `.env.webserver`       | Started automatically at http://127.0.0.1:3106   |

The DB test (`tests/db`) reads the app's database. On a local app, set `DATABASE_PATH` in `.env.local` to the absolute path of that file, for example `/path/to/dojo.lms.lite/data/dojo.sqlite`. With `ENV=webserver` it is set automatically.

### Useful options

```bash
# Single file
ENV=webserver npx playwright test tests/<test-case.spec.ts>

# Headed mode
ENV=webserver npx playwright test --headed

# UI mode
ENV=webserver npx playwright test --ui

# Number of Workers
ENV=webserver npx playwright test --workers=1

# Last Failed
npx playwright test --last-failed

# Open a trace
npx playwright show-trace <trace.zip>
```

### Tags

```bash
# List all tests with a tag (doesn't run them)
npx playwright test --grep "@smoke" --list

# Run tests with a tag
npx playwright test --grep "@smoke"

# Run tests with any of several tags
npx playwright test --grep "@smoke|@auth"
```

## Report

Latest report on GitHub Pages: <https://alexad-aqa.github.io/playwright-ts-e2e-framework/>

It is generated and published by the CI workflow on every push to `main`, whether the tests pass or fail. A manual run on `main` with the `webserver` environment publishes it too. Pull requests and `stg` runs don't.

To open the report from your last local run:

```bash
npx playwright show-report
```
