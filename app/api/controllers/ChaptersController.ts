// api/controllers/ChaptersController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export class ChaptersController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  async createChapter(courseId: string, data: object) {
    return this.request.post(API_ENDPOINTS.chapters.list(courseId), {
      data,
      headers: this.headers,
    });
  }

  async updateChapter(courseId: string, chapterId: string, data: object) {
    return this.request.patch(API_ENDPOINTS.chapters.byId(courseId, chapterId), {
      data,
      headers: this.headers,
    });
  }
}
