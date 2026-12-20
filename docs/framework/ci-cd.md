# CI/CD

The workflow is `.github/workflows/playwright.yml`.

## When it runs

| Trigger                | Environment                       |
| ---------------------- | --------------------------------- |
| Push to `main`         | `webserver`                       |
| Pull request to `main` | `webserver`                       |
| Manual run             | `webserver` or `stg`, your choice |

The `stg` environment in Github workflow is for demonstration purposes.

A manual run also takes an optional tag, such as `@smoke` or `@smoke|@auth|@db`. A newer run on the same branch cancels the older one.

## Workflow Steps

1. Check out this repo and, for `webserver`, `dojo.lms.lite` (`main`) next to it.
2. Set up Node 22.17.
3. For `webserver`, install and build the app.
4. Install test dependencies and Chromium.
5. Run the tests.
6. Upload the HTML report.
7. On `main` with `webserver`, publish the report to GitHub Pages.

## Variables and secrets

They are set per GitHub environment (Settings → Environments).

| Name                                | Kind     |
| ----------------------------------- | -------- |
| `BASE_URL`                          | Variable |
| `STUDENT_EMAIL`, `STUDENT_PASSWORD` | Secret   |
| `ADMIN_EMAIL`, `ADMIN_PASSWORD`     | Secret   |

The workflow sets `CI` and `ENV` itself.

## Behaviour on CI

- One worker.
- Up to 2 retries per test.
- The run fails if `test.only` is left in the code.
- The app server is always started fresh.


## Pre-commit hook

Husky runs `lint-staged`: Prettier and ESLint on staged code files, Prettier on JSON and Markdown.
