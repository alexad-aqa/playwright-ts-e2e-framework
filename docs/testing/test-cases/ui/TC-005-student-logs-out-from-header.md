# TC-005: Student logs out from the header

> A logged-in student signs out with the button in the header. The student lands on the login page and stays logged out, also after a reload.

|                 |                                                                                              |
| --------------- | -------------------------------------------------------------------------------------------- |
| **ID**          | TC-005                                                                                       |
| **Type**        | UI (one screen)                                                                              |
| **Priority**    | High                                                                                         |
| **Severity**    | -                                                                                            |
| **Automatable** | Yes                                                                                          |
| **Who**         | Student                                                                                      |
| **Status**      | Automated                                                                                    |
| **Automated**   | Yes, all steps                                                                               |
| **Spec**        | `tests/ui/logout.ui.spec.ts`                                                                 |
| **Requirement** | Coverage matrix, Login / Logout (the server deletes the session). Capstone item 2, "logout". |
| **Risk**        | R5                                                                                           |
| **TMS ID**      | -                                                                                            |

## Before the test

- There is a new student, logged in in the browser. The test creates the student every time, so the shared default student is not used. Logging out ends its session and would break tests that run in parallel.

## Steps

**1. Student opens the courses page**

- **What happens:** The logged-in student opens `/courses`.
- **Expected result:** The header shows the student's name and the sign-out button «Вийти».

**2. Student signs out**

- **What happens:** The student clicks «Вийти» in the header.
- **Expected result:** The browser goes to the login page (`/sign-in`).

**3. The header shows a logged-out user**

- **What happens:** The student looks at the header.
- **Expected result:**
  - «Увійти» and the sign-up link are shown.
  - The student's name and the sign-out button are not on the page.

**4. Student reloads the page**

- **What happens:** The student reloads the page.
- **Expected result:** The header still shows «Увійти». The student is still logged out.

## After the test

- The student created by the test is deleted automatically.

## Notes

Technical details for developers and testers.

- **Tags:** `@ui` `@regression` `@smoke`.
- **Run:** `ENV=webserver npx playwright test --grep "TC-005"`.
- **Fixtures:** `coursesPage`, which uses `studentPage` (it signs up a new student through the API) and also cleans up. `newStudentSignUp` gives the student's name.
- **Page objects:** `CoursesPage` (`openCourses()`), `HeaderComponent` (`signOut()`, locators `nav-username`, `nav-sign-out`, `nav-sign-in`) and `BasePage` (`currentPath()`, `reloadPage()`).
- **Out of scope:** redirect from `/dashboard` when logged out. That is the "Dashboard protection" row of the coverage matrix. The API side of sign-out is TC-006.
- **Open question:** after logout, does the browser Back button show a cached logged-in page? Left out until the expected behaviour is known.
