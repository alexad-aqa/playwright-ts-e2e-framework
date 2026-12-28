# E2E tests (`tests/e2e/*.e2e.spec.ts`)

A full user journey across roles. Set up with the API (fast, reliable) and use the UI only for what the case is about. The reference is `tests/e2e/student-completes-course.e2e.spec.ts` (TC-001).

## Pattern

```ts
import { expect, test } from '@fixtures/index';

test.describe('TC-0xx: <title>', () => {
  test(
    '<Actor does A → Actor does B → result>',
    {
      tag: ['@e2e', '@regression'],
      annotation: { type: 'testcase', description: 'TC-0xx' },
    },
    async ({ courseProgramPage, createCourse, publishChapterWithQuiz }) => {
      const { course, firstChapter } =
        await test.step('Admin publishes a course (API)', async () => {
          const course = await createCourse({ published: true });
          const firstChapter = await publishChapterWithQuiz(course.id);
          return { course, firstChapter };
        });

      await test.step('Student opens the course', async () => {
        await courseProgramPage.openCourseProgram(course.id);
        await expect(courseProgramPage.locators.enrollInCourseButton).toBeVisible();
      });
    },
  );
});
```

## Rules specific to E2E

- One `test.step` per row of the case. Return values from a step when the next step needs them.
- Set up and clean up through fixtures and helpers: `createCourse`, `createChapter`, `publishChapterWithQuiz`, `reviewHomework`, `newStudentSignUp`, `pageAs`. `createCourse` and `newStudentSignUp` clean up on their own.
- Admin actions that are not under test go through the API, not the admin UI.
- Use the page objects for what the user sees. Assertions on the screen are in the spec, with web-first matchers.
- A loop inside a step is allowed only where it makes the step readable (TC-001 has one). Do not add `if`.
- Keep a journey to one case. If it grows past about 10 steps, say so and suggest splitting it.
