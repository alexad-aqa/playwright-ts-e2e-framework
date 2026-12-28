---
description: Stage 1 gate. Mark reviewed draft cases as approved and update the coverage matrix
argument-hint: <TC-### [TC-### ...] | all-drafts>
---

I have reviewed and approve these test cases: $ARGUMENTS

1. Find the case files for those IDs in `docs/testing/test-cases/`. For `all-drafts`, list every file whose **Status** row is `Draft` and ask me to confirm the list before changing anything.
2. For each case, check the info table is complete (ID, Type, Priority, Who, Requirement) and every step has an expected result. If something is missing, report it and leave that case as `Draft`.
3. Set the **Status** row to `Approved` on the complete cases.
4. Update the matching rows in `docs/testing/coverage-matrix.md` and the "Covered by" column in `docs/testing/risk-analysis.md` only where a case is now planned. Use the wording style already in those files, and mark planned (not yet automated) cases in the Notes column.
5. List what you changed. There is no TMS yet, so the markdown files are the source of truth. Tell me which files to import when a TMS is chosen. Do not commit.
