// api/controllers/ExercisesController.ts
import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export type BaseExercisePayload = {
  title: string;
  prompt: string;
};

export type QuizPayload = BaseExercisePayload & {
  kind: 'QUIZ';
  options: string[];
  answer: number;
};

export type CodePayload = BaseExercisePayload & {
  kind: 'CODE';
  starter: string;
  tests: { input: number[]; expected: number }[];
};

export type ExercisePayload = QuizPayload | CodePayload;

export class ExercisesController {
  private readonly headers = { Origin: new URL(getRequiredEnv('BASE_URL')).origin };

  constructor(private request: APIRequestContext) {}

  async createExercise(courseId: string, chapterId: string, data: ExercisePayload) {
    return this.request.post(API_ENDPOINTS.exercises.list(courseId, chapterId), {
      data,
      headers: this.headers,
    });
  }
}
