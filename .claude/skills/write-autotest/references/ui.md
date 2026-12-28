# UI tests (`tests/ui/*.ui.spec.ts`)

One screen or form. No `page`, no locators in the spec: use the page object from a fixture (`loginPage`, `signUpPage`, `dashboardPage`, `courseProgramPage`, `courseLearnPage`; see `app/fixtures/pages.ts` for which user each one is logged in as).

## Page object layout

Each page is a folder in `app/ui/pages/<Name>Page/` with three classes:

- `<Name>Page.ts`: single actions (`open`, `fillEmail`, `submit`), and `locators` and `steps` properties
- `<Name>PageLocators.ts`: locators and text constants, using `this.root.getByTestId(...)`. A method such as `errorMessage('invalidCredentials')` returns a filtered locator
- `<Name>PageSteps.ts`: several actions as one step (`submitLoginForm(email, password)`)

A new page also needs a fixture in `app/fixtures/pages.ts`, a route in `app/ui/routes.ts`, and the class extending `BasePage` / `BaseLocators`. Shared parts (header, course card) go in `app/ui/components/`.

## Single test pattern

```ts
import { expect, test } from '@fixtures/index';

test.describe('TC-0xx: <title>', () => {
  test(
    '<unique test title>',
    {
      tag: ['@ui', '@regression'],
      annotation: { type: 'testcase', description: 'TC-0xx' },
    },
    async ({ loginPage }) => {
      await test.step('Open the login page', async () => {
        await loginPage.open();
      });

      await test.step('Submit an empty form', async () => {
        await loginPage.steps.submitLoginForm('', '');
      });

      await test.step('Browser validation messages are shown', async () => {
        await expect(loginPage.locators.loginEmailInput).not.toHaveJSProperty(
          'validationMessage',
          '',
        );
      });
    },
  );
});
```

## Data-driven pattern (DDT)

Cases go in `app/data/<name>.data.ts` as an array of `{ id, description, <input>, verify }`. `verify` receives the page object and holds the assertions. The spec loops and creates one test per row. See `tests/ui/login.ui.spec.ts` and `app/data/login.data.ts`. Put the annotation on every generated test.

## Rules specific to UI

- Assert with web-first matchers: `toBeVisible`, `toHaveText`, `toHaveCount`, `toBeHidden`. No `waitForTimeout`.
- Every locator must match exactly one element, unless you assert a count.
- App text is in Ukrainian. Keep it in the `TEXT` constants of the locators class, not in specs.
- Users: use the fixtures (`newStudentSignUp`, `pageAs`, `adminLogin`, default users from `app/data/default-users.data.ts`). Do not log in through the form unless the form is what the case tests.
