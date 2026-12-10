import { EnrollmentController } from '@api/controllers/EnrollmentController.js';
import { test as authTest, expect } from '@fixtures/auth.js';

type EnrollmentFixtures = {
  studentEnrollment: EnrollmentController;
  enrollStudent: (courseId: string) => Promise<void>;
};

export const test = authTest.extend<EnrollmentFixtures>({
  studentEnrollment: async ({ studentRequest }, use) => {
    await use(new EnrollmentController(studentRequest));
  },

  enrollStudent: async ({ studentEnrollment }, use) => {
    await use(async (courseId) => {
      const response = await studentEnrollment.enroll(courseId);
      await expect(response).toBeOK();
    });
  },
});
