# Causes of a failing test

Check them in this order. Stop at the first one the evidence confirms.

## 1. Environment

The test never really ran against a working app.

| Sign                                                            | Look at                                                                                           |
| --------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Connection refused, timeout on the first request                | Was the app started? `ENV=local` needs `npm run dev` on :3000. `ENV=webserver` starts it on :3106 |
| 401 on every login, or the setup project fails                  | The admin and student accounts and `.env.*` values. Do not print them                             |
| `DATABASE_PATH` errors in `tests/db`                            | On a local app the variable must be an absolute path to its database                              |
| Everything fails right after a change to `playwright.config.ts` | The config diff                                                                                   |
| 429 with «Сервер зайнятий. Повторіть за кілька секунд»          | The app hashes only 2 passwords at once (risk R13). Many parallel sign-ups or logins trigger it   |
| 429 with «Забагато спроб. Повторіть через 15 хвилин»            | The attempt limit (20 per 15 minutes). A run that logs in many times can hit it                   |

A 429 "server busy" in a fixture, before the test body, is usually this and not a test bug. Confirm it by running with `--workers=1`.

## 2. Test data

| Sign                                                          | Look at                                                                     |
| ------------------------------------------------------------- | --------------------------------------------------------------------------- |
| 409 "email already registered" or a duplicate title           | A value that is not unique. Data must come from the builders in `app/data/` |
| Passes alone, fails in a parallel run                         | Two tests share an account or a record                                      |
| A test ends a session or changes the default student or admin | Shared accounts must never change. Use a new student                        |
| Fails after an earlier failed run                             | Leftover data. Cleanup that is not in a `finally` or a fixture              |
| `playwright/.auth` state rejected                             | The saved login is old: run the setup project again                         |

## 3. Test code

| Sign                                                           | Look at                                                                |
| -------------------------------------------------------------- | ---------------------------------------------------------------------- |
| Locator not found or matches several elements                  | The locators class and the real page (screenshot, `error-context.md`)  |
| The text or status the test expects differs from the case file | The test and the case disagree. Say which one the requirement supports |
| The assertion runs before the page is ready                    | A missing web-first assertion. Never fix it with a sleep               |
| A step uses data from an earlier step that failed quietly      | The helper that should have checked a status                           |

## 4. Flaky

The same test passes and fails with no change.

- `--repeat-each=5 --workers=1` gives mixed results.
- The failure depends on timing, order or load.
- Name the likely cause: a race between a click and a navigation, an assertion that does not retry, or two tests sharing data. A flaky test is a test bug until proven otherwise.

## 5. App bug

Only after 1 to 4 are ruled out.

- It fails every time, with `--workers=1` and with a fresh student.
- The actual behaviour contradicts the case's **Expected result** and the requirement.
- The app code in `../dojo.lms.lite` (read-only) or its docs confirm what the app does.

Write it up with `bug-report.md`. Do not change the test to match the bug.
