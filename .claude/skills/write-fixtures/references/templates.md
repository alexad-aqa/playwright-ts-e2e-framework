# Templates

Copy the closest existing fixture file and adapt it.

## Page object fixture

`app/fixtures/pages.ts`:

```ts
coursesPage: async ({ studentPage }, use) => {
  await use(new CoursesPage(studentPage));
},
```

Add the type to the fixtures type of the file as the neighbouring entries do.

## Factory fixture with cleanup

`app/fixtures/courses.ts`. The fixture gives the test a function, records every id it creates, and deletes them after the test. Helpers take the admin's `adminLogin` request:

```ts
createCourse: async ({ adminLogin }, use) => {
  const createdIds: string[] = [];

  await use(async (overrides) => {
    const course = await createCourse(adminLogin, overrides);
    createdIds.push(course.id);
    return course;
  });

  for (const id of createdIds) {
    await deleteCourse(adminLogin, id);
  }
},
```

Cleanup runs after `use()` returns, which happens when the test ends, passed or failed. Add the function type to the fixtures type at the top of the file.

## Resource that must be closed

`app/fixtures/db.ts`:

```ts
// Playwright requires a destructuring pattern here, even when no fixtures are used.
// eslint-disable-next-line no-empty-pattern
userDb: async ({}, use) => {
  const client = new DbClient();
  await use(new UserQueries(client));
  client.close();
},
```

## New fixture file and the index

```ts
// app/fixtures/payments.ts
import { test as base } from '@playwright/test';

export const paymentsTest = base.extend<PaymentsFixtures>({
  // fixtures
});
```

```ts
// app/fixtures/index.ts
export const test = mergeTests(
  authTest,
  coursesTest,
  enrollmentTest,
  pagesTest,
  dbTest,
  paymentsTest,
);
export { expect } from '@playwright/test';
```

Append the new test object at the end. Keep the existing `expect` export.

## Using fixtures in a spec

```ts
import { test, expect } from '@fixtures/index';

test('TC-005: ...', async ({ coursesPage }) => {
  await coursesPage.openCourses();
});
```

A spec asks only for the fixtures it uses.
