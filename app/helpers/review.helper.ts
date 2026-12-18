import { ReviewsController, type ReviewPayload } from '@api/controllers/ReviewsController';
import { expect, type APIRequestContext } from '@playwright/test';

export async function reviewHomework(
  adminRequest: APIRequestContext,
  courseId: string,
  homeworkId: string,
  review: ReviewPayload,
) {
  const response = await new ReviewsController(adminRequest).reviewHomework(
    courseId,
    homeworkId,
    review,
  );
  await expect(response).toBeOK();
}
