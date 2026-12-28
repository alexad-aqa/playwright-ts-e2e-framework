# Risk analysis

The risks cover the whole `dojo.lms.lite` app, not only what is automated so far. Likelihood and impact are rated Low, Medium or High. The ratings are estimates; review them when the app changes.

| #   | Area        | Risk                                                                                           | Likelihood | Impact | Priority | Covered by     |
| --- | ----------- | ---------------------------------------------------------------------------------------------- | ---------- | ------ | -------- | -------------- |
| R1  | Access      | A student reads or changes admin data: roster, reviews, course editing                         | Medium     | High   | High     | -              |
| R2  | Access      | A user sees course content, files or unpublished courses without enrollment                    | Medium     | High   | High     | -              |
| R3  | Access      | A request from a foreign origin is accepted (only non-GET requests check `Origin`)             | Low        | High   | Medium   | -              |
| R4  | Auth        | Sign up or login breaks, or passwords or roles are stored wrongly                              | Low        | High   | High     | TC-002, TC-003, TC-004 |
| R5  | Auth        | The attempt limit (20 per 15 minutes), logout or session expiry (7 days) does not work         | Medium     | High   | High     | - (planned: TC-005, TC-006) |
| R6  | Learning    | A student fakes a passed code exercise: the server trusts the `passed` flag sent by the browser | Medium     | Medium | Medium   | -              |
| R7  | Learning    | Quiz grading, progress or completion percent is calculated wrongly                             | Medium     | High   | High     | TC-001         |
| R8  | Code runner | Submitted code escapes the sandboxed iframe or never stops (5 second timeout)                  | Low        | High   | High     | -              |
| R9  | Homework    | Submission, review or resubmission loses work or comments                                      | Medium     | Medium | Medium   | TC-001 (part)  |
| R10 | Content     | Deleting, reordering or unpublishing a chapter or course leaves broken or orphaned data        | Medium     | Medium | Medium   | -              |
| R11 | Files       | Wrong file types or sizes are accepted (5 MB limit), or downloads are corrupted or unsafe      | Medium     | Medium | Medium   | -              |
| R12 | Data        | Data is lost without backups, or the single SQLite file locks under concurrent writes          | Low        | High   | Medium   | -              |
| R13 | Performance | With the 512 MB limit, password hashing (2 at once) or large files in the database fail requests | Medium     | Medium | Medium   | -              |
| R14 | UI          | The layout is unusable on mobile or with a keyboard, or Ukrainian texts break                  | Medium     | Low    | Low      | -              |

"Covered by" lists the tests in this repo only. The app repo has its own tests.

## Summary

Update the numbers when a row changes.

| Priority | Risks  | With a test          | Without a test                         |
| -------- | ------ | -------------------- | -------------------------------------- |
| High     | 6      | 2 (R4, R7)           | R1, R2, R5, R8                         |
| Medium   | 7      | 1 partly (R9)        | R3, R6, R10, R11, R12, R13             |
| Low      | 1      | 0                    | R14                                    |
| **All**  | **14** | **3** (2 fully, 1 partly) | **11**                            |
