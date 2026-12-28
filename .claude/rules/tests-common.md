---
paths: ['tests/**']
---

# Rules for all tests

- TypeScript only; no `any`
- Never use `page.waitForTimeout()` or hardcoded sleeps
- Every test has at least one meaningful assertion: an `expect` in the test, or in the `verify` of its DDT row
- Tests are independent: no shared state, no order dependency
- No hardcoded credentials or URLs; read them from env/config
- Tag every test: @smoke or @regression (plus @ui / @api / @e2e / @db)
- Reuse existing page objects and fixtures before creating new ones
- Import `test` and `expect` from `@fixtures/index` and use the aliases from `tsconfig.json`
- No locators and no `page` in specs; get page objects from fixtures, never with `new`
- No `if`, `console.log`, `test.only` or `test.skip`; use web-first assertions
- Name the `describe` block `TC-###: <title>`; test titles are unique
- Give every test `annotation: { type: 'testcase', description: 'TC-###' }`
- Split long tests with `test.step`, one step per row of the test case
- Build data with the builders in `app/data/`; a test removes what it creates, in `finally` if assertions come first
- Never sign out or change the shared admin or default student; use a new student
