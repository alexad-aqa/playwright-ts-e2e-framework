// api/controllers/CoursesController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export type CoursePayload = {
  title: string;
  description: string;
  category: string;
  published: boolean;
};

export class CoursesController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  async createCourse(data: CoursePayload) {
    return this.request.post(API_ENDPOINTS.courses.list, { data, headers: this.headers });
  }

  async updateCourse(courseId: string, data: Partial<CoursePayload>) {
    return this.request.patch(API_ENDPOINTS.courses.byId(courseId), {
      data,
      headers: this.headers,
    });
  }

  async deleteCourse(courseId: string) {
    return this.request.delete(API_ENDPOINTS.courses.byId(courseId), { headers: this.headers });
  }

  async addStudent(courseId: string, data: object) {
    return this.request.post(API_ENDPOINTS.courses.students(courseId), {
      data,
      headers: this.headers,
    });
  }
}
