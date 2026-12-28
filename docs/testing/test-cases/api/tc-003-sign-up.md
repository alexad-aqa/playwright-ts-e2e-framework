# TC-003: Sign up with valid and invalid data

> A visitor creates an account with valid data. Invalid data and an already used email are rejected.

|                 |                                 |
| --------------- | ------------------------------- |
| **ID**          | TC-003                          |
| **Type**        | API                             |
| **Priority**    | High                            |
| **Severity**    | -                               |
| **Automatable** | Yes                             |
| **Who**         | Visitor                         |
| **Automated**   | Yes, all cases                  |
| **Spec**        | `tests/api/sign-up.api.spec.ts` |

## Before the test

- There is an administrator account, used for clean-up.
- There is a student account, used for the duplicate email case.

## Steps

1. Send a sign-up request with the data from the case.
2. Check the status code and the response body.

## Cases

| #   | Data                        | Status | Expected response                    |
| --- | --------------------------- | ------ | ------------------------------------ |
| 1   | Valid name, email, password | 201    | The new user with role `STUDENT`     |
| 2   | Name of 1 character         | 400    | Error about the name format          |
| 3   | Name of spaces only         | 400    | Error about the name format          |
| 4   | Badly formed email          | 400    | Error about the email format         |
| 5   | Password of 7 characters    | 400    | Error that the password is too short |
| 6   | Email already registered    | 409    | Error that the email is registered   |

## After the test

- An account created by the test is deleted.

## Notes

Technical details for developers and testers.

- **Tags:** `@api` `@regression`.
- **Run:** `npx playwright test sign-up.api`.
- **Endpoint:** `POST /api/auth/sign-up`.
- **Data:** `app/data/sign-up.data.ts`. Each case has its own `verify`.
- **Error texts:** `app/api/errorMessages.ts`.
- **Clean-up:** `deleteStudent` with the `adminLogin` fixture.
