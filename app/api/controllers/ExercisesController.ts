// api/controllers/ExercisesController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export class ExercisesController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASEURL')).origin };

  constructor(private request: APIRequestContext) {}

  async createExercise(courseId: string, chapterId: string, data: object) {
    return this.request.post(API_ENDPOINTS.exercises.list(courseId, chapterId), {
      data,
      headers: this.headers,
    });
  }
}
