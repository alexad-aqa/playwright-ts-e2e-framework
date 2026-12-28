---
description: Stage 1 gate. Show the final list, then mark the confirmed cases as approved for the TMS and update the coverage matrix
argument-hint: <TC-### [TC-### ...] | all-drafts>
---

I have reviewed and approve these test cases: $ARGUMENTS

1. Find the case files for those IDs in `docs/testing/test-cases/`. For `all-drafts`, take every file whose **Status** row is `Draft`. Check that each case is complete: the info table (ID, Type, Severity, Priority, Automatable, Who, Requirement) and an expected result for every step.
2. Show me the final list, and change nothing yet:
   - **To publish** (Status → `Approved`, listed for the TMS import): a table of ID, title, type, severity, priority, automatable.
   - **Left as Draft**: a table of ID, title, reason. It holds every other case whose Status is `Draft` (reason: not selected) and every selected case that failed the check (reason: what is missing).
3. Wait for my yes. If I change the list, show it again and wait again.
4. After my yes, set the **Status** row to `Approved` on the cases to publish.
5. Update the matching rows in `docs/testing/coverage-matrix.md` and the "Covered by" column in `docs/testing/risk-analysis.md` only where a case is now planned. Use the wording style already in those files, and mark planned (not yet automated) cases in the Notes column.
6. List what you changed. Only approved cases go to the TMS. There is no TMS yet, so the markdown files are the source of truth: list the approved files to import when a TMS is chosen. Do not commit.
7. Remind me of the next human step: choose which approved cases to automate, by priority, and run `/automate-test` for each. Cases with **Automatable** `No` stay manual.
