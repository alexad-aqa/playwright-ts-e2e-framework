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

## AI workflow

Claude Code drafts test cases and tests. A human approves at every gate: approving cases, reviewing code, committing, pushing and merging. The full flow, the case format and the list of files are in [docs/framework/ai-workflow.md](docs/framework/ai-workflow.md).

Each task is split into three layers, and each layer has one job:

| Layer   | Folder              | Job                                                                                      | Example                                                              |
| ------- | ------------------- | ---------------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| Command | `.claude/commands/` | The entry point and the gate. Checks the preconditions, hands the work over, then stops. | `/automate-test TC-005`                                              |
| Agent   | `.claude/agents/`   | A role with a limited set of tools. It does the work and cannot go beyond its tools.     | `test-planner` writes only case files. `test-reviewer` is read-only. |
| Skill   | `.claude/skills/`   | The reusable how-to: steps, patterns and checklists. Any agent or person can use it.     | `write-autotest`                                                     |

A command hands the work to an agent, and the agent follows a skill. The tasks are in workflow order:

| Task               | Command                 | Agent                                  | Skill                                                           |
| ------------------ | ----------------------- | -------------------------------------- | --------------------------------------------------------------- |
| Plan cases         | `/plan-tests`           | `test-planner`                         | `design-test-case`                                              |
| Approve cases      | `/publish-tests`        | none                                   | none                                                            |
| Write a test       | `/automate-test`        | `test-automator`, then `test-reviewer` | `write-autotest`, `playwright-cli`                              |
| Add framework code | inside `/automate-test` | `test-automator`                       | `create-page-object`, `create-api-controller`, `write-fixtures` |
| Review             | `/review-tests`         | `test-reviewer`                        | `review-changes`                                                |
| Run a test         | `/run-test`             | none                                   | `triage-failure`, for a failure                                 |

What the human does at each step:

| Step               | Human action                                                                                            |
| ------------------ | ------------------------------------------------------------------------------------------------------- |
| Plan cases         | Gives the requirement. Reviews the cases and the suggested severity, priority and if it is automatable. |
| Approve cases      | Checks the final list (to publish, left as Draft) and says yes. Only approved cases go to the TMS.      |
| Write a test       | Selects approved cases by priority and creates a feature branch. Reviews the diff and the verdict.      |
| Add framework code | Reviews the new page objects, controllers and fixtures.                                                 |
| Review             | Re-runs it after editing the code. Decides which findings to fix.                                       |
| Run a test         | Reads the result. For a failure, applies the proposed fix or files the bug.                             |
| Commit, push, PR   | Commits, pushes and opens the pull request with the review checklist.                                   |
| Merge              | Merges to `main` after CI is green and the review is approved.                                          |

`/run-test` and `/publish-tests` have no agent on purpose. They run one command or edit a few table rows, which needs no restricted role.

Three more things apply to every layer. `CLAUDE.md` holds the rules and the human gates, and it is the one place to change them. `.claude/rules/` holds the rules for one part of the code (`tests/ui`, `tests/api`, `app` and so on), and Claude Code applies them when it works on files in that part. `.claude/settings.json` denies `git commit`, `git push` and `git merge`, so the gates do not depend on the agents obeying.
