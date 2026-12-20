import { ChaptersController, type ChapterPayload } from '@api/controllers/ChaptersController';
import { buildChapter, buildChapterUpdate } from '@data/chapter.data';
import { createQuizExercise, type CreatedQuizExercise } from '@helpers/exercise.helper';
import { expect, type APIRequestContext } from '@playwright/test';

export type CreatedChapter = { id: string; title: string } & Record<string, unknown>;

export async function createChapter(
  adminRequest: APIRequestContext,
  courseId: string,
  overrides?: Partial<ChapterPayload>,
): Promise<CreatedChapter> {
  const payload = buildChapter(overrides);
  const response = await new ChaptersController(adminRequest).createChapter(courseId, payload);
  await expect(response).toBeOK();
  const created = (await response.json()) as { id: string };
  return { ...created, title: payload.title };
}

export async function updateChapter(
  adminRequest: APIRequestContext,
  courseId: string,
  chapterId: string,
  overrides?: Partial<ChapterPayload>,
) {
  const response = await new ChaptersController(adminRequest).updateChapter(
    courseId,
    chapterId,
    buildChapterUpdate(overrides),
  );
  await expect(response).toBeOK();
  return (await response.json()) as CreatedChapter;
}

export async function publishChapterWithQuiz(
  adminRequest: APIRequestContext,
  courseId: string,
  quizCount = 1,
) {
  const chapter = await createChapter(adminRequest, courseId);
  await updateChapter(adminRequest, courseId, chapter.id, {
    title: chapter.title,
    published: true,
  });

  const quizzes: CreatedQuizExercise[] = [];
  for (let i = 0; i < quizCount; i++) {
    quizzes.push(await createQuizExercise(adminRequest, courseId, chapter.id));
  }

  return { ...chapter, quizzes };
}
