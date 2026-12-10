import { ChaptersController } from '@api/controllers/ChaptersController.js';
import { CoursesController } from '@api/controllers/CoursesController.js';
import { ExercisesController } from '@api/controllers/ExercisesController.js';
import { ReviewsController, type ReviewPayload } from '@api/controllers/ReviewsController.js';
import { buildChapter, buildChapterUpdate, type ChapterPayload } from '@data/chapterData.js';
import { buildCourse, type CoursePayload } from '@data/courseData.js';
import {
  buildCodeExercise,
  buildQuizExercise,
  type CodePayload,
  type QuizPayload,
} from '@data/exerciseData.js';
import { test as authTest, expect } from '@fixtures/auth.js';

type CreatedCourse = { id: string; title: string } & Record<string, unknown>;
type CreatedChapter = { id: string; title: string } & Record<string, unknown>;
type CreatedExercise = { id: string } & Record<string, unknown>;
type CreatedQuizExercise = CreatedExercise & { options: string[]; correctAnswer: number };

type CoursesFixtures = {
  adminCourses: CoursesController;
  adminChapters: ChaptersController;
  adminExercises: ExercisesController;
  adminReviews: ReviewsController;
  createCourse: (overrides?: Partial<CoursePayload>) => Promise<CreatedCourse>;
  createChapter: (courseId: string, overrides?: Partial<ChapterPayload>) => Promise<CreatedChapter>;
  updateChapter: (
    courseId: string,
    chapterId: string,
    overrides?: Partial<ChapterPayload>,
  ) => Promise<CreatedChapter>;
  createQuizExercise: (
    courseId: string,
    chapterId: string,
    overrides?: Partial<QuizPayload>,
  ) => Promise<CreatedQuizExercise>;
  createCodeExercise: (
    courseId: string,
    chapterId: string,
    overrides?: Partial<CodePayload>,
  ) => Promise<CreatedExercise>;
  reviewHomework: (courseId: string, homeworkId: string, review: ReviewPayload) => Promise<void>;
  publishChapterWithQuiz: (
    courseId: string,
    quizCount?: number,
  ) => Promise<CreatedChapter & { quizzes: CreatedQuizExercise[] }>;
};

export const test = authTest.extend<CoursesFixtures>({
  adminCourses: async ({ adminRequest }, use) => {
    await use(new CoursesController(adminRequest));
  },

  adminChapters: async ({ adminRequest }, use) => {
    await use(new ChaptersController(adminRequest));
  },

  adminExercises: async ({ adminRequest }, use) => {
    await use(new ExercisesController(adminRequest));
  },

  adminReviews: async ({ adminRequest }, use) => {
    await use(new ReviewsController(adminRequest));
  },

  createCourse: async ({ adminCourses }, use) => {
    const createdIds: string[] = [];

    await use(async (overrides) => {
      const payload = buildCourse(overrides);
      const response = await adminCourses.createCourse(payload);
      await expect(response).toBeOK();
      const course = { ...((await response.json()) as { id: string }), title: payload.title };
      createdIds.push(course.id);
      return course;
    });

    for (const id of createdIds) {
      const response = await adminCourses.deleteCourse(id);
      await expect(response, `cleanup: delete course ${id}`).toBeOK();
    }
  },

  createChapter: async ({ adminChapters }, use) => {
    await use(async (courseId, overrides) => {
      const payload = buildChapter(overrides);
      const response = await adminChapters.createChapter(courseId, payload);
      await expect(response).toBeOK();
      const created = (await response.json()) as { id: string };
      return { ...created, title: payload.title };
    });
  },

  updateChapter: async ({ adminChapters }, use) => {
    await use(async (courseId, chapterId, overrides) => {
      const response = await adminChapters.updateChapter(
        courseId,
        chapterId,
        buildChapterUpdate(overrides),
      );
      await expect(response).toBeOK();
      return (await response.json()) as CreatedChapter;
    });
  },

  createQuizExercise: async ({ adminExercises }, use) => {
    await use(async (courseId, chapterId, overrides) => {
      const payload = buildQuizExercise(overrides);
      const response = await adminExercises.createExercise(courseId, chapterId, payload);
      await expect(response).toBeOK();
      const created = (await response.json()) as CreatedExercise;
      return { ...created, options: payload.options, correctAnswer: payload.answer };
    });
  },

  createCodeExercise: async ({ adminExercises }, use) => {
    await use(async (courseId, chapterId, overrides) => {
      const response = await adminExercises.createExercise(
        courseId,
        chapterId,
        buildCodeExercise(overrides),
      );
      await expect(response).toBeOK();
      return (await response.json()) as CreatedExercise;
    });
  },

  publishChapterWithQuiz: async ({ createChapter, updateChapter, createQuizExercise }, use) => {
    await use(async (courseId, quizCount = 1) => {
      const chapter = await createChapter(courseId);
      await updateChapter(courseId, chapter.id, { title: chapter.title, published: true });

      const quizzes: CreatedQuizExercise[] = [];
      for (let i = 0; i < quizCount; i++) {
        quizzes.push(await createQuizExercise(courseId, chapter.id));
      }

      return { ...chapter, quizzes };
    });
  },

  reviewHomework: async ({ adminReviews }, use) => {
    await use(async (courseId, homeworkId, review) => {
      const response = await adminReviews.reviewHomework(courseId, homeworkId, review);
      await expect(response).toBeOK();
    });
  },
});
