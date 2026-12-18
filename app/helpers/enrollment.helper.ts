import { EnrollmentController } from '@api/controllers/EnrollmentController';
import { expect, type APIRequestContext } from '@playwright/test';

export async function enrollIntoCourse(studentRequest: APIRequestContext, courseId: string) {
  const response = await new EnrollmentController(studentRequest).enroll(courseId);
  await expect(response).toBeOK();
}
