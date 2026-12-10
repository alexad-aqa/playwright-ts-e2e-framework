// api/controllers/ReviewsController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import type { APIRequestContext } from '@playwright/test';

export type ReviewPayload =
  { status: 'ACCEPTED'; feedback?: string } | { status: 'REVISION'; feedback: string };

export class ReviewsController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  /** PATCH /api/courses/:courseId/reviews/:reviewId */
  async reviewHomework(courseId: string, homeworkId: string, data: ReviewPayload) {
    return this.request.patch(API_ENDPOINTS.reviews.byHWId(courseId, homeworkId), {
      data,
      headers: this.headers,
    });
  }
}
