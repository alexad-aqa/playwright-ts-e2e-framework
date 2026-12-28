# API tests (`tests/api/*.api.spec.ts`)

Check responses of the app's HTTP API with the Playwright `request` fixture. No browser, no `page`.

## Building blocks

- Controllers in `app/api/controllers/` (`UserController`, `CoursesController`, ...) wrap the endpoints from `app/api/endpoints.ts`.
- Expected error texts are in `app/api/errorMessages.ts` (`API_ERRORS`). Never write them inline.
- Payloads come from data builders in `app/data/` (for example `newUserData()`), which keep values unique for parallel runs.
- Setup and cleanup go through helpers in `app/helpers/` and fixtures (`adminLogin`, `createCourse`), which check statuses themselves.

## Pattern

```ts
import { UserController } from '@api/controllers/UserController';
import { newUserData } from '@data/new-users.data';
import { expect, test } from '@fixtures/index';
import { deleteStudent } from '@helpers/user.helper';

test.describe('TC-0xx: <title>', () => {
  test(
    '<unique test title>',
    {
      tag: ['@api', '@regression'],
      annotation: { type: 'testcase', description: 'TC-0xx' },
    },
    async ({ request, adminLogin }) => {
      const response = await test.step('Send the request', async () => {
        const response = await new UserController(request).signUp(newUserData());
        await deleteStudent(adminLogin, response);
        return response;
      });

      await test.step('Check status and body', async () => {
        expect(response.status()).toBe(201);
        expect(await response.json()).toMatchObject({ user: { role: 'STUDENT' } });
      });
    },
  );
});
```

## DDT

Rows in `app/data/<name>.data.ts`: `{ id, description, payload, verify }`, with `verify(response)` doing the assertions. The spec loops over the rows. See `tests/api/sign-up.api.spec.ts` and `app/data/sign-up.data.ts`. Put the annotation on every generated test.

## Rules specific to API

- Assert the status code and the body (`toMatchObject`, or the exact error from `API_ERRORS`). Add schema or header checks when the case asks for them.
- Users: prefer the fixtures from `app/fixtures/auth.ts` (see the fixture table in `docs/framework/architecture.md`). `newStudentSignUp` gives a new student and deletes it after the test. `newStudentLogin` gives an API context logged in as that student, for tests that need a live session (for example sign-out). `adminLogin` and `defaultStudentLogin` are the shared accounts: never sign them out or change them.
- Anything the test creates is removed by a fixture when one fits. Otherwise remove it in the test, with `try`/`finally` when assertions come before the cleanup. If the case Notes name `try`/`finally` but a fixture does the same job, use the fixture and list it as an assumption.
- Permission cases: call the same endpoint as a student, as admin and logged out, and assert 401 or 403 as the case says.
