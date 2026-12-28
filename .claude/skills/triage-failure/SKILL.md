---
name: triage-failure
description: Diagnose a failing Playwright test run and say whether the cause is the test code, the test data, the environment, flakiness or an app bug. Use when a test fails or a run is red. Read-only: it proposes fixes and bug reports, it never applies them.
---

Follow `CLAUDE.md` for the rules. This skill is the method.

## Steps

1. **Find the failure.** Use the test the user names. Otherwise read `test-results/.last-run.json` (it lists the failed test ids) and the folders in `test-results/`. If there is no failure to look at, say so. Do not start a full run just to look for one.
2. **Collect the evidence** for each failing test, before you run anything:
   - the error message, the failing line and which `test.step` it was in
   - for an API failure: the call log in the error (status, headers, response text)
   - in `test-results/<test-folder>/`, when present: `error-context.md`, the screenshot and `trace.zip`. Do not read `playwright/.auth/` or the `.env.*` files.
   - the case file for the `TC-###` in the test title: what the **Expected result** says
3. **Classify the cause** with `references/causes.md`. Take the causes in the order given there, from the cheapest to rule out to the most expensive.
4. **Check it with one cheap experiment** when the evidence is not enough. Run the one test, never the whole suite:
   - `ENV=webserver npx playwright test --grep "TC-###" --repeat-each=5 --workers=1` separates a flaky test from a steady failure
   - the same command with default workers shows whether parallel runs cause it
   - for a suspected app bug, read the app code in `../dojo.lms.lite` (read-only) and compare with the case's expected result
5. **Report** in the format below. Propose the fix as a diff. Do not apply it.

## Rules

- Never "fix" a failure by weakening an assertion, changing an expected result or adding a timeout. If the test and the case file disagree, say which one looks wrong and let the human decide.
- Never change the app repo.
- Say how sure you are. A cause you could not confirm is "likely", not "found".
- If it looks like an app bug, draft a report with `references/bug-report.md`.

## Report format

```
Test:       TC-### <title> (file:line)
Result:     failed in step "<step name>"
Cause:      test code | test data | environment | flaky | app bug  (confidence: high | medium | low)
Evidence:   what you saw (error, status, response, screenshot), one line each
Check done: the experiment and its result, or "none needed"
Proposal:   the diff to the test, data or config, or the bug report, or the question for the human
```

Report several failures as one block each, and group the ones that share a cause.
