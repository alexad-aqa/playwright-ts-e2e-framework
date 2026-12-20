# Risk analysis

Likelihood and impact are rated Low, Medium or High. The ratings are estimates; review them when the app changes.

| #   | Risk                                                   | Likelihood | Impact | Priority | Covered by     |
| --- | ------------------------------------------------------ | ---------- | ------ | -------- | -------------- |
| R1  | A student opens or changes admin content               | Medium     | High   | High     | -              |
| R2  | Course content or files are open without enrollment    | Medium     | High   | High     | -              |
| R3  | Submitted code escapes isolation or never stops        | Low        | High   | High     | -              |
| R4  | Passwords or roles are stored wrongly at sign up       | Low        | High   | High     | TC-004         |
| R5  | A user can't log in or sign up                         | Low        | High   | High     | TC-002, TC-003 |
| R6  | Progress or completion is calculated wrongly           | Medium     | High   | High     | TC-001         |
| R7  | Homework review or resubmission loses work or comments | Medium     | Medium | Medium   | TC-001 (part)  |
| R8  | Deleting or reordering content breaks a course         | Medium     | Medium | Medium   | -              |
| R9  | Invalid files are accepted or downloads are corrupted  | Medium     | Medium | Medium   | -              |
| R10 | The layout is unusable on mobile or with a keyboard    | Medium     | Low    | Low      | -              |

"Covered by" lists the tests in this repo only. The app repo has its own tests.
