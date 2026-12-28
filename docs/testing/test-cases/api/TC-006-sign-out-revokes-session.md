# TC-006: Sign-out ends the session

> After a student signs out, the old session no longer works. Signing out when nobody is logged in does not fail.

|                 |                                                                                                                 |
| --------------- | --------------------------------------------------------------------------------------------------------------- |
| **ID**          | TC-006                                                                                                          |
| **Type**        | API                                                                                                             |
| **Priority**    | High                                                                                                            |
| **Severity**    | -                                                                                                               |
| **Automatable** | Yes                                                                                                             |
| **Who**         | Student                                                                                                         |
| **Status**      | Automated                                                                                                       |
| **Automated**   | Yes                                                                                                             |
| **Spec**        | `tests/api/sign-out.api.spec.ts`                                                                                |
| **Requirement** | Coverage matrix, Login / Logout (the server deletes the session). `POST /api/auth/sign-out` "Відкликати сесію". |
| **Risk**        | R5                                                                                                              |
| **TMS ID**      | -                                                                                                               |

## Before the test

- There is an administrator account, used for clean-up.
- A new student is signed up through the API. Sign-up logs the student in, so the session cookie `dojo_session` is set.

## Steps

**1. Student uses the session**

- **What happens:** The student calls `GET /api/admin/courses`, an admin-only endpoint. The test keeps the value of the session cookie.
- **Expected result:** Status 403 with the error «Потрібні права адміністратора». The server knows the student (logged in) but refuses, because the student is not an administrator.

**2. Student signs out**

- **What happens:** `POST /api/auth/sign-out`.
- **Expected result:** Status 200 and the body `{ "ok": true }`. The response removes the `dojo_session` cookie.

**3. The old session is rejected**

- **What happens:** `GET /api/admin/courses` is called again with the cookie value saved in step 1.
- **Expected result:** Status 401 with the error «Увійдіть до облікового запису». The server no longer knows the student. The change from 403 to 401 shows that the session is gone.

**4. Signing out again does not fail**

- **What happens:** `POST /api/auth/sign-out` with no session.
- **Expected result:** Status 200 and the body `{ "ok": true }`.

## After the test

- The student created by the test is deleted, also if a check fails.

## Notes

Technical details for developers and testers.

- **Tags:** `@api` `@regression`.
- **Run:** `ENV=webserver npx playwright test --grep "TC-006"`.
- **Endpoints:** `POST /api/auth/sign-out` (`API_ENDPOINTS.auth.signOut`) and `GET /api/admin/courses`. The second one is not in `app/api/endpoints.ts` yet, so add it, for example `admin: { courses: '/api/admin/courses' }`.
- **Data and clean-up:** the `newStudentLogin` fixture (`app/fixtures/auth.ts`). It signs up and logs in a new student, and its `newStudentSignUp` dependency deletes the student through `adminLogin` after the test, also when a check fails. No `try`/`finally` in the spec.
- **Step 3 cookie:** read the `dojo_session` value from the context before sign-out and send it explicitly in step 3. The sign-out response clears the cookie from the context, so reusing the context would give 401 without proving the server ended the session.
- **Decision (steps 1 and 3):** the student's course list is not an API route (it only exists inside the `/dashboard` page), so the test uses the admin-only `GET /api/admin/courses`. It needs no data and no cleanup beyond the student. 403 means "logged in, not admin", 401 means "not logged in".
- **Decision (step 4):** signing out with no session returns 200 and `{ ok: true }`, as the app code does (`logout(undefined)` does nothing). The test treats this as expected behaviour.
- **Origin check:** non-GET requests are checked for `Origin`. Send the same origin the other API tests use.
