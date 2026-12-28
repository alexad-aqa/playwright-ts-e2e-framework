# playwright-ts-e2e-framework

Playwright + TypeScript end-to-end tests for `dojo.lms.lite` (the app repo sits next to this one at `../dojo.lms.lite`).

Read these before changing anything: `docs/framework/writing-tests.md`, `docs/framework/architecture.md`, `docs/testing/test-strategy.md`. The AI workflow is in `docs/framework/ai-workflow.md`.

## Commands

```bash
npm run lint
npm run format:check
npm run format                      # prettier --write
ENV=webserver npx playwright test   # starts the app itself on :3106
ENV=webserver npx playwright test --grep "TC-004"   # one test case
```

`ENV=local` (the default) needs the app running on :3000. Prefer `ENV=webserver`.

## Rules for specs

- Specs live in `tests/{ui,api,e2e,db}/` and are named `*.{ui,api,e2e,db}.spec.ts`.
- Import `test` and `expect` from `@fixtures/index`. Use the import aliases from `tsconfig.json` (`@api`, `@data`, `@fixtures`, `@ui`, `@helpers`, `@db`, `@config`).
- No locators and no `page` in specs: use page objects and their `locators`. Get page objects from fixtures, not `new`.
- No `if`, no `console.log`, no `waitForTimeout`, no `test.only`. Use web-first assertions.
- Split long tests with `test.step`.
- Name the `describe` block `TC-###: <title>`. Test titles must be unique.
- Tag every test or block with its type (`@ui`, `@api`, `@e2e`, `@db`) and a suite (`@regression`, `@smoke`).
- Every test carries its case ID as an annotation so results can be linked back to the test case:
  `{ tag: [...], annotation: { type: 'testcase', description: 'TC-###' } }`
- Build data with the builders in `app/data/`. Each test creates and removes its own data so tests can run in parallel.
- DDT: put cases in `app/data/` as an array of `id`, `description`, input and `verify`.

## Test cases

Test cases are markdown files in `docs/testing/test-cases/<type>/TC-###-<slug>.md`, written from `docs/testing/test-cases/TEMPLATE.md` (same format as TC-001 to TC-004: an info table, then steps). IDs are never reused. The next ID is the highest `TC-###` found in `docs/testing/test-cases/`, `tests/` and `docs/testing/coverage-matrix.md`, plus one.

The **Status** row of the info table: `Draft` → `Approved` (human) → `Automated`. Older cases without a Status row count as automated when they say "Automated: Yes".

**Severity**, **Priority** and **Automatable** are suggested by the planner and decided by the human in the review. Only approved cases go to the TMS. Cases the human does not approve stay `Draft`.

## Human gates: never skip

- Do not set a case's Status to `Approved`. Only the human does, or `/publish-tests` after the human says so.
- `/publish-tests` shows the final list (to publish, left as Draft) and changes nothing before the human says yes.
- The human chooses which approved cases to automate, by priority. Automate only cases whose Status is `Approved` and whose **Automatable** is not `No`, and never on `main`: work on a feature branch.
- Every automated test goes through the `test-reviewer` agent before it is shown to the human. `/automate-test` does this. The agent review never replaces the human review.
- Do not run `git commit`, `git push`, `git merge`, or open or merge a pull request. The human does these.
- Do not read or print `.env.local`, `.env.webserver`, `.env.stg` or the contents of `playwright/.auth/`.
- Do not edit assertions or expected results just to make a failing test pass. Report the failure and its likely cause (test, data, or app bug) instead.
- Do not change the app repo (`../dojo.lms.lite`).
