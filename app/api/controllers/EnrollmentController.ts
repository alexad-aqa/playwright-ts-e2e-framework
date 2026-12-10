// api/controllers/EnrollmentController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export class EnrollmentController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  async enroll(courseId: string) {
    return this.request.post(API_ENDPOINTS.courses.enroll(courseId), {
      data: [],
      headers: this.headers,
    });
  }
}
