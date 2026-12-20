# Writing tests

## Where a test goes

| Folder       | What it checks                 | File name       |
| ------------ | ------------------------------ | --------------- |
| `tests/ui/`  | One screen or form             | `*.ui.spec.ts`  |
| `tests/api/` | API responses                  | `*.api.spec.ts` |
| `tests/e2e/` | A full user journey            | `*.e2e.spec.ts` |
| `tests/db/`  | What is stored in the database | `*.db.spec.ts`  |

## Names and tags

- Name the `describe` block after the test case: `TC-004: ...`. 
- Tag each test or block with its type (`@ui`, `@api`, `@e2e`, `@db`) and suite (`@regression`, `@smoke`).
- Test titles must be unique.

## Rules

- Import `test` and `expect` from `@fixtures/index`.
- Keep locators and `page` out of specs. Use page objects and their `locators`.
- Get page objects from fixtures instead of `new`.
- No `if` or `console.log` in tests.
- Use web-first assertions and no `waitForTimeout`.
- Split long tests with `test.step`.

## Test data and cleanup

- Build data with the functions in `app/data/`. They keep values unique so tests can run in parallel.
- Each test creates what it needs and removes it.
- `createCourse` and `newStudentSignUp` clean up automatically.
- If a test creates something itself, delete it in the test. Use `try`/`finally` when assertions come before the cleanup.

## Data-driven tests

Put the cases in `app/data/` as an array of `id`, `description`, input and `verify`. The spec loops over the array and creates one test per case. See `login.data.ts` and `sign-up.data.ts`.

## Where `expect` lives today

- E2E and DB specs call `expect` in the test.
- DDT specs call it inside `verify` in the data file.
- Helpers, some page object methods and `auth.setup.ts` use it to fail early.

## Before a pull request

```bash
npm run lint
npm run format:check
ENV=webserver npx playwright test
```

Then go through the checklist in the pull request template.
