# Coverage matrix

The areas come from the capstone ideas in the app repo. Coverage counts the tests in this repo only.

Each area has sub-areas. A sub-area is **Covered** when the main cases are tested, **Partly** when some are, and **None** when no test targets it.

## Common

| Area         | Sub-area                                         | Coverage | Tests          | Notes                                                                       |
| ------------ | ------------------------------------------------ | -------- | -------------- | --------------------------------------------------------------------------- |
| Registration | Name, email and password checks, duplicate email | Covered  | TC-003         | Through the API                                                             |
| Registration | Stored data: lowercase email, hashed password    | Covered  | TC-004         | Checked in the database                                                     |
| Registration | Sign-up form in the UI                           | None     | -              | `SignUpPage` exists, no test yet                                            |
| Login        | Valid and invalid credentials                    | Covered  | TC-002         | Form validation and server errors                                           |
| Login        | Session after page reload                        | None     | -              |                                                                             |
| Login        | Logout                                           | Covered  | TC-005, TC-006 | UI logout from the header (TC-005). The server deletes the session (TC-006) |
| Login        | Dashboard protection for logged-out visitors     | None     | -              | Expected redirect to the login page                                         |
| Login        | Attempt limit (20 per 15 minutes)                | None     | -              | 429 «Забагато спроб»                                                        |
| Roles        | Sign-up cannot set the admin role                | Covered  | TC-004         |                                                                             |
| Roles        | Admin pages hidden from students                 | None     | -              | No admin link, redirect from `/admin/courses`                               |
| Roles        | 403 on admin changes made by a student           | None     | -              | API                                                                         |
| Access       | Student enrolls in a course                      | Covered  | TC-001         |                                                                             |
| Access       | Admin adds or removes a student                  | None     | -              |                                                                             |
| Access       | Course content closed without enrollment         | None     | -              |                                                                             |
| Access       | Course files closed without enrollment           | None     | -              |                                                                             |

## Admin

| Area      | Sub-area                          | Coverage | Tests | Notes                                     |
| --------- | --------------------------------- | -------- | ----- | ----------------------------------------- |
| Courses   | Create, edit and delete in the UI | None     | -     | TC-001 creates its course through the API |
| Courses   | Drafts and publishing             | None     | -     | TC-001 publishes through the API          |
| Courses   | Roster (enrolled students)        | None     | -     |                                           |
| Chapters  | Create and edit in the UI         | None     | -     | TC-001 creates chapters through the API   |
| Chapters  | Delete                            | None     | -     |                                           |
| Chapters  | Reorder                           | None     | -     |                                           |
| Chapters  | Publish and hide                  | None     | -     |                                           |
| Exercises | Create a quiz or a JS exercise    | None     | -     |                                           |
| Exercises | Edit, delete and reorder          | None     | -     |                                           |
| Homework  | Accept in the UI                  | None     | -     | TC-001 accepts through the API            |
| Homework  | Request a revision with a comment | None     | -     |                                           |

## Student

| Area         | Sub-area                                      | Coverage | Tests  | Notes                                 |
| ------------ | --------------------------------------------- | -------- | ------ | ------------------------------------- |
| Courses      | Course page and program                       | Covered  | TC-001 |                                       |
| Courses      | Search and category                           | None     | -      |                                       |
| Courses      | Empty list                                    | None     | -      |                                       |
| Courses      | Only published courses visible                | None     | -      |                                       |
| Chapters     | Chapter list and opening a chapter            | Covered  | TC-001 | A new chapter appears after a refresh |
| Chapters     | Draft chapters hidden                         | None     | -      |                                       |
| Chapters     | Going back to a previous chapter              | None     | -      |                                       |
| Quiz         | Correct answer                                | Covered  | TC-001 |                                       |
| Quiz         | Wrong answer and retry                        | None     | -      |                                       |
| Quiz         | Saved result after reload                     | None     | -      |                                       |
| JS Exercises | Correct solution                              | None     | -      |                                       |
| JS Exercises | Wrong solution, syntax error                  | None     | -      |                                       |
| JS Exercises | Endless loop (5 second limit)                 | None     | -      |                                       |
| Homework     | Submit and see the accepted status            | Covered  | TC-001 |                                       |
| Homework     | Revision, resubmission and seeing the comment | None     | -      |                                       |
| Completion   | Progress, and 100% after approval             | Covered  | TC-001 |                                       |
| Completion   | Reading alone does not complete a course      | None     | -      |                                       |

## Other

| Area  | Sub-area                       | Coverage | Tests | Notes                           |
| ----- | ------------------------------ | -------- | ----- | ------------------------------- |
| Files | Upload and download            | None     | -     |                                 |
| Files | Type and size checks (5 MB)    | None     | -     |                                 |
| API   | No session, wrong Origin       | None     | -     |                                 |
| API   | Foreign IDs, broken JSON       | None     | -     |                                 |
| API   | Response schema validation     | None     | -     | Planned: Zod                    |
| UI    | Mobile layout                  | None     | -     |                                 |
| UI    | Keyboard use and accessibility | None     | -     | Planned: `@axe-core/playwright` |
| UI    | Empty lists, network errors    | None     | -     |                                 |

## Summary

Update the numbers when a row changes.

| Group   | Covered | Total  | Coverage |
| ------- | ------- | ------ | -------- |
| Common  | 6       | 15     | 40%      |
| Admin   | 0       | 11     | 0%       |
| Student | 5       | 17     | 29%      |
| Other   | 0       | 8      | 0%       |
| **All** | **11**  | **51** | **22%**  |
