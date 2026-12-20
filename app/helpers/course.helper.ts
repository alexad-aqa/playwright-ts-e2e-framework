import { CoursesController, type CoursePayload } from '@api/controllers/CoursesController';
import { buildCourse } from '@data/course.data';
import { expect, type APIRequestContext } from '@playwright/test';

export type CreatedCourse = { id: string; title: string } & Record<string, unknown>;

export async function createCourse(
  adminRequest: APIRequestContext,
  overrides?: Partial<CoursePayload>,
): Promise<CreatedCourse> {
  const payload = buildCourse(overrides);
  const response = await new CoursesController(adminRequest).createCourse(payload);
  await expect(response).toBeOK();
  return { ...((await response.json()) as { id: string }), title: payload.title };
}

export async function deleteCourse(adminRequest: APIRequestContext, courseId: string) {
  const response = await new CoursesController(adminRequest).deleteCourse(courseId);
  await expect(response, `cleanup: delete course ${courseId}`).toBeOK();
}
