# Test strategy

## Goal

Find out early whether the main flows of Dojo LMS Lite still work: sign up, log in, publish a course, study it and review homework.

## Test levels

| Level | Use it for                                  | Example |
| ----- | ------------------------------------------- | ------- |
| API   | Validation, permissions, status codes       | TC-003  |
| UI    | Form behaviour and what the user sees       | TC-002  |
| E2E   | A few critical journeys across roles        | TC-001  |
| DB    | What is stored and can't be seen in the API | TC-004  |

Check a rule at the lowest level that can prove it. Keep E2E tests few, because they are the slowest and break most often.

## What to automate

- Automate flows that are critical, repeated or easy to break.
- Set up data through the API, and use the UI only for the behaviour under test.
- Test exploratory, visual and usability questions by hand.

## Test data

- Each test creates its own data and removes it, so tests can run in parallel.
- The admin and the default student are shared accounts. Tests log in with them but don't change them.

## Environments

- Local app or `webserver`: the main place to test, including in CI.
- `stg`: for demonstration purposes.
- Never test against a server you don't own or weren't given access to.

## Suites

- `@smoke`: the most important checks, quick to run.
- `@regression`: everything that should pass before a merge.

## Defects

A failing test is first checked for a problem in the test or the data. If the app is at fault, report it with the steps, the expected and actual results, and the trace, screenshot if available.
