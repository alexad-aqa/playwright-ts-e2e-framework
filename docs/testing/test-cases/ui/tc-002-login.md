# TC-002: Login with valid and invalid data

> A user logs in with a correct email and password. Wrong or missing data is rejected.

|                 |                             |
| --------------- | --------------------------- |
| **ID**          | TC-002                      |
| **Type**        | UI (one form)               |
| **Priority**    | High                        |
| **Severity**    | -                           |
| **Automatable** | Yes                         |
| **Who**         | Student                     |
| **Automated**   | Yes, all cases              |
| **Spec**        | `tests/ui/login.ui.spec.ts` |

## Before the test

- There is a student account.
- The user is logged out.

## Steps

1. Open the login page.
2. Enter the email and password from the case.
3. Submit the form.

## Cases

| #   | Data                               | Expected result                        |
| --- | ---------------------------------- | -------------------------------------- |
| 1   | Valid email and password           | The user's name and Sign out are shown |
| 2   | Empty email and password           | The browser marks both fields          |
| 3   | Empty email                        | The browser marks the email field      |
| 4   | Empty password                     | The browser marks the password field   |
| 5   | Badly formed email (`user@`)       | The browser marks the email field      |
| 6   | Password shorter than 8 characters | The browser marks the password field   |
| 7   | Unknown email                      | «Неправильний email або пароль»        |
| 8   | Wrong password                     | «Неправильний email або пароль»        |

## After the test

- Nothing to clean up.

## Notes

Technical details for developers and testers.

- **Tags:** `@ui` `@regression` `@smoke`.
- **Run:** `npx playwright test login.ui`.
- **Data:** `app/data/login.data.ts`. Each case has its own `verify`.
- **Account:** `STUDENT_EMAIL` and `STUDENT_PASSWORD`.
- **Page objects:** `LoginPage` with `LoginPageSteps`.
- **Cases 2–6:** checked through the field's `validationMessage`.
