# Coverage matrix

The areas come from the capstone ideas in the app repo. Coverage counts the tests in this repo only.

| Area         | Coverage | Tests          | Missing                                             |
| ------------ | -------- | -------------- | --------------------------------------------------- |
| Registration | Covered  | TC-003, TC-004 | -                                                   |
| Login        | Partly   | TC-002         | Session after reload, logout, dashboard protection  |
| Roles        | Partly   | TC-004         | Hidden admin pages, 403 on admin changes            |
| Courses      | Partly   | TC-001         | Editing, drafts, search, category, empty list       |
| Chapters     | Partly   | TC-001         | Deleting, reordering, hidden drafts, going back     |
| Access       | Partly   | TC-001         | Manual adding, revoking, closed content and files   |
| Quiz         | Partly   | TC-001         | Wrong answer, retry, saved result                   |
| JavaScript   | None     | -              | Correct and wrong solution, syntax error, endless loop |
| Homework     | Partly   | TC-001         | Revision, resubmission, comment                     |
| Completion   | Partly   | TC-001         | Reading alone doesn't complete a course             |
| Files        | None     | -              | Upload, download, content, type and size checks     |
| API          | None     | -              | No session, wrong Origin, foreign IDs, broken JSON  |
| UI           | None     | -              | Mobile, keyboard, labels, empty lists, network errors |

**Covered:** the main cases are tested. **Partly:** some are. **None:** no test targets the area.
