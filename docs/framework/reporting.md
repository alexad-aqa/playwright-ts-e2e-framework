# Reporting

## Reporters

| Where   | Reporters        | HTML report             |
| ------- | ---------------- | ----------------------- |
| Locally | `list`, `html`   | Opens when a test fails |
| CI      | `github`, `html` | Never opens by itself   |

The HTML report is written to `playwright-report/`.

## Failure evidence

Both are kept for failed tests only and are attached to the report:

- a screenshot
- a trace

## Reports from CI

- **Artifact:** every run uploads `playwright-report-<environment>`, kept for 30 days. Download and unzip it, then run `npx playwright show-report <folder>`.
- **GitHub Pages:** <https://alexad-aqa.github.io/playwright-ts-e2e-framework/> shows the latest `webserver` run on `main`, passed or failed.
- **Annotations:** the `github` reporter marks failures on the run and the pull request.
