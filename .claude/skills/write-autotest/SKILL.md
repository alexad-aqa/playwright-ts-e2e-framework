---
name: write-autotest
description: Write the Playwright automation (ui, api, e2e or db) for one approved test case in docs/testing/test-cases/. Use when asked to automate a test case or add a test. Does not run the test or touch git.
---

Follow `CLAUDE.md` for the rules. This skill is the procedure and the patterns.

## Steps

1. **Read the case** in `docs/testing/test-cases/<type>/TC-###-*.md`. It must be `Approved` (see `CLAUDE.md`). If a step or expected result is unclear or cannot be automated as written, stop and ask. Do not guess.
2. **Pick the type** from the case's **Type** row (`ui`, `api`, `e2e`, `db`). Read `references/<type>.md` before writing.
3. **Reuse before you add.** Look in `app/fixtures/`, `app/helpers/`, `app/data/`, `app/ui/pages/`, `app/ui/components/`, `app/api/controllers/` and the closest existing spec in `tests/<type>/`. Add new code only when nothing fits, in the folder where it belongs.
   When something is missing, read the matching skill before you write it: `.claude/skills/create-page-object/SKILL.md` (page object, component, wait for a request), `.claude/skills/create-api-controller/SKILL.md` (endpoint, controller, helper), `.claude/skills/write-fixtures/SKILL.md` (fixture).
4. **Write the spec** in `tests/<type>/<slug>.<type>.spec.ts`:
   - `test.describe('TC-###: <case title>', ...)`
   - tags: the type (`@ui`, `@api`, `@e2e`, `@db`) and the suite from the case's Notes, **Tags** line (`@regression`, `@smoke`)
   - on every test or block: `annotation: { type: 'testcase', description: 'TC-###' }`
   - one `test.step` per row of the case's steps table, named like the case wording
   - each expected result becomes an assertion. Never drop or weaken one.
5. **Look at the real page** for UI locators you are unsure about, with the `playwright-cli` skill or the Playwright MCP. Prefer `getByTestId` where the app has test ids (see the existing locators classes), then `getByRole`, `getByLabel`, `getByText`. Never invent a locator.
6. **Update the case file** info table: set **Spec** to the spec path. Leave **Status** and **Automated** as they are.
7. **Check statically:** `npm run format`, `npm run lint`, `npx tsc --noEmit`. Fix what they report.
8. **Stop.** Do not run the test, commit or push. `/run-test TC-###` runs it, after the human has read the code.
9. **Summarise:** files created or changed, what the case covers, assumptions, anything you could not automate.

If the test is later run and fails, never fix it by weakening an assertion or adding a timeout. If the app looks wrong, report it as a bug.

## Where things live

| Need                      | Look in                                                                    |
| ------------------------- | -------------------------------------------------------------------------- |
| Page objects, components  | `app/ui/pages/<Name>Page/`, `app/ui/components/`, `app/ui/routes.ts`       |
| Fixtures                  | `app/fixtures/` (merged in `app/fixtures/index.ts`)                        |
| Data builders, DDT cases  | `app/data/`                                                                |
| API actions with checks   | `app/helpers/`                                                             |
| API controllers, messages | `app/api/controllers/`, `app/api/endpoints.ts`, `app/api/errorMessages.ts` |
| DB queries                | `app/db/`                                                                  |

Run commands use the environment, not a Playwright project: `ENV=webserver npx playwright test tests/<type>/<file>`.
