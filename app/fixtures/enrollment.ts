import { test as authTest } from '@fixtures/auth.js';
import { enrollIntoCourse } from '@helpers/enrollment.helper';
import type { APIRequestContext } from '@playwright/test';

type EnrollmentFixtures = {
  courseEnrollment: (courseId: string, studentRequest?: APIRequestContext) => Promise<void>;
};

export const test = authTest.extend<EnrollmentFixtures>({
  courseEnrollment: async ({ defaultStudentLogin }, use) => {
    await use(async (courseId, studentRequest = defaultStudentLogin) => {
      await enrollIntoCourse(studentRequest, courseId);
    });
  },
});
