// api/controllers/ChaptersController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export type ChapterPayload = {
  title: string;
  published: boolean;
  notes?: string;
  video_url?: string;
  homework?: string;
};

export type ChapterUpdatePayload = Partial<ChapterPayload>;

export class ChaptersController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  async createChapter(courseId: string, data: ChapterPayload) {
    return this.request.post(API_ENDPOINTS.chapters.list(courseId), {
      data,
      headers: this.headers,
    });
  }

  async updateChapter(courseId: string, chapterId: string, data: ChapterUpdatePayload) {
    return this.request.patch(API_ENDPOINTS.chapters.byId(courseId, chapterId), {
      data,
      headers: this.headers,
    });
  }
}
