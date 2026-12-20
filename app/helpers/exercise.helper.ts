import {
  ExercisesController,
  type CodePayload,
  type QuizPayload,
} from '@api/controllers/ExercisesController';
import { buildCodeExercise, buildQuizExercise } from '@data/exercise.data';
import { expect, type APIRequestContext } from '@playwright/test';

export type CreatedExercise = { id: string } & Record<string, unknown>;
export type CreatedQuizExercise = CreatedExercise & { options: string[]; correctAnswer: number };

export async function createQuizExercise(
  adminRequest: APIRequestContext,
  courseId: string,
  chapterId: string,
  overrides?: Partial<QuizPayload>,
): Promise<CreatedQuizExercise> {
  const payload = buildQuizExercise(overrides);
  const response = await new ExercisesController(adminRequest).createExercise(
    courseId,
    chapterId,
    payload,
  );
  await expect(response).toBeOK();
  const created = (await response.json()) as CreatedExercise;
  return { ...created, options: payload.options, correctAnswer: payload.answer };
}

export async function createCodeExercise(
  adminRequest: APIRequestContext,
  courseId: string,
  chapterId: string,
  overrides?: Partial<CodePayload>,
): Promise<CreatedExercise> {
  const response = await new ExercisesController(adminRequest).createExercise(
    courseId,
    chapterId,
    buildCodeExercise(overrides),
  );
  await expect(response).toBeOK();
  return (await response.json()) as CreatedExercise;
}
