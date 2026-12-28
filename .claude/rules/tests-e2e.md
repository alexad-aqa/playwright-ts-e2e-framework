---
paths: ['tests/e2e/**']
---

# Rules for E2E tests

- One test is one journey: one test case
- Set up through the API (fixtures, helpers); use the UI only for what the case is about
- Admin actions that are not under test go through the API
- One `test.step` per row of the case; return a value from a step when the next step needs it
- A loop inside a step only where it keeps the step readable (as in TC-001); never `if`
- Keep E2E tests few; if a journey passes about 10 steps, suggest splitting it
