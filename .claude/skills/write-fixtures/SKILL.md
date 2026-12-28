---
name: write-fixtures
description: Create or extend a Playwright fixture in app/fixtures/. Use when a new page object needs a fixture, when setup and cleanup should be shared by several tests, or when a new fixture file must be merged into the index. Follows docs/framework/architecture.md. Does not run tests, commit or push.
---

The structure is in `docs/framework/architecture.md` → Fixtures. The constraints are in `.claude/rules/app-code.md`. This skill is the procedure and the templates.

## Where a fixture goes

| What it provides                    | File                         |
| ----------------------------------- | ---------------------------- |
| a page object                       | `app/fixtures/pages.ts`      |
| authenticated users and their pages | `app/fixtures/auth.ts`       |
| courses and their cleanup           | `app/fixtures/courses.ts`    |
| enrollments                         | `app/fixtures/enrollment.ts` |
| a database client                   | `app/fixtures/db.ts`         |

A new area gets a new file, and the file is merged in `app/fixtures/index.ts`. Specs import `test` and `expect` only from `@fixtures/index`.

## Steps

1. **Check what exists.** Do not add a fixture that a neighbour already provides. Read `app/fixtures/index.ts` to see what the merged `test` offers.
2. **Pick the file** from the table, or create a new one.
3. **Write the fixture** from `references/templates.md`.
4. **Name it** as the thing it provides, lowercase first: `coursesPage` for `CoursesPage`, `createCourse` for a factory.
5. **Merge a new file** in `index.ts` by appending it to `mergeTests(...)`. Do not reorder the existing entries.
6. **Check statically:** `npm run format`, `npm run lint`, `npx tsc --noEmit`.
7. **Stop.** Do not run the test, commit or push.
8. **Report:** the fixtures you added and the files you changed.

## Rules in short

- One fixture per page object. A component is not a fixture.
- A fixture that creates data removes it after `await use(...)`, even when the test fails. A factory fixture records what it created and removes it all.
- A fixture builds an object and hands it over. It does not assert and does not contain test logic.
- Do not use `{ auto: true }` for something that only some tests need.
- A page object that needs a signed-in user is built from that user's page (`studentPage`), not from a raw `page`.
- Do not store state between tests in a module variable. Parallel workers do not share it.
