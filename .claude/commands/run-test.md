---
description: Run the automated test for one test case and summarise the result
argument-hint: <TC-###>
---

Run test case $ARGUMENTS:

```bash
ENV=webserver npx playwright test --grep "$ARGUMENTS"
```

Run it once. Then report the pass or fail per test, with the duration.

If a test failed, use the `triage-failure` skill on it and show me its report: the cause (environment, test data, test code, flaky or app bug), the evidence, and the proposed fix as a diff or a bug report. Do not apply the fix. Wait for my yes.

If it passed, run it again with `--repeat-each=3` to check it is stable. If that run fails, use the `triage-failure` skill on that failure too, and do not mark the case as automated.

Do not change assertions or expected results to make it pass.

If everything passes, set the **Status** row to `Automated` and **Automated** to `Yes` in the case file's info table, then remind me of the remaining human steps: review the diff, commit, push the branch and open the pull request.
