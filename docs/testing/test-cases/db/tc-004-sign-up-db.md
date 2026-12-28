# TC-004: A new account is stored correctly

> After sign-up, the database holds the right data: a lowercase email, the student role and no readable password.

|                 |                               |
| --------------- | ----------------------------- |
| **ID**          | TC-004                        |
| **Type**        | Database check                |
| **Priority**    | High                          |
| **Severity**    | -                             |
| **Automatable** | Yes                           |
| **Who**         | Visitor                       |
| **Automated**   | Yes, all steps                |
| **Spec**        | `tests/db/sign-up.db.spec.ts` |

## Before the test

- There is an administrator account, used for clean-up.
- The test can read the app's database.

## Steps

**1. Sign up with an uppercase email and the role `ADMIN`**

- **Expected result:** The account is created (status 201).

**2. Check the stored account**

- **Expected result:**
  - The email is stored in lowercase.
  - The role is `STUDENT`, not `ADMIN`.
  - The password is stored as a hash, not as typed.
  - The user has one session.

**3. Delete the account**

- **Expected result:** The user and the session are gone from the database.

## After the test

- The account is deleted in step 3, also if a check in step 2 fails.

## Notes

Technical details for developers and testers.

- **Tags:** `@db` `@regression`.
- **Run:** `ENV=webserver npx playwright test sign-up.db`. On a local app, set `DATABASE_PATH` to the absolute path of its database file.
- **Fixtures:** `userDb` (read-only queries), `adminLogin`.
- **Password format:** 32 hex characters, `:`, 128 hex characters.
