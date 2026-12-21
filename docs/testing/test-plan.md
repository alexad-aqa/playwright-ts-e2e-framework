# Test plan

The general approach is in the [test strategy](test-strategy.md).

## In scope

Sign up, log in, roles, courses, chapters, enrollment, quizzes, JavaScript exercises, homework, progress and files.

## Out of scope

- Load and performance testing.
- Security testing beyond access and input checks.
- Browsers other than Desktop Chrome.

## Start when

- The app starts and `/api/health` answers.
- The environment variables are set.

## Done when

- All tests pass in CI.
- No open defect blocks a main flow.
- New behaviour has a test or a note on why not.

## Deliverables

- Test cases in `docs/testing/test-cases/`. They are written as Markdown for demonstration. In a real project they would live in a test management system such as TestRail, and each automated test would reference its case id there.
- Automated tests in `tests/`.
- The HTML report from each run.
