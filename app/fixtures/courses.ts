import type { ChapterPayload } from '@api/controllers/ChaptersController.js';
import type { CoursePayload } from '@api/controllers/CoursesController.js';
import type { CodePayload, QuizPayload } from '@api/controllers/ExercisesController.js';
import type { ReviewPayload } from '@api/controllers/ReviewsController.js';
import { test as authTest } from '@fixtures/auth.js';
import {
  createChapter,
  publishChapterWithQuiz,
  updateChapter,
  type CreatedChapter,
} from '@helpers/chapter.helper';
import { createCourse, deleteCourse, type CreatedCourse } from '@helpers/course.helper';
import {
  createCodeExercise,
  createQuizExercise,
  type CreatedExercise,
  type CreatedQuizExercise,
} from '@helpers/exercise.helper';
import { reviewHomework } from '@helpers/review.helper';

type CoursesFixtures = {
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
  createCourse: async ({ adminLogin }, use) => {
    const createdIds: string[] = [];

    await use(async (overrides) => {
      const course = await createCourse(adminLogin, overrides);
      createdIds.push(course.id);
      return course;
    });

    for (const id of createdIds) {
      await deleteCourse(adminLogin, id);
    }
  },

  createChapter: async ({ adminLogin }, use) => {
    await use(async (courseId, overrides) => createChapter(adminLogin, courseId, overrides));
  },

  updateChapter: async ({ adminLogin }, use) => {
    await use(async (courseId, chapterId, overrides) =>
      updateChapter(adminLogin, courseId, chapterId, overrides),
    );
  },

  createQuizExercise: async ({ adminLogin }, use) => {
    await use(async (courseId, chapterId, overrides) =>
      createQuizExercise(adminLogin, courseId, chapterId, overrides),
    );
  },

  createCodeExercise: async ({ adminLogin }, use) => {
    await use(async (courseId, chapterId, overrides) =>
      createCodeExercise(adminLogin, courseId, chapterId, overrides),
    );
  },

  publishChapterWithQuiz: async ({ adminLogin }, use) => {
    await use(async (courseId, quizCount) =>
      publishChapterWithQuiz(adminLogin, courseId, quizCount),
    );
  },

  reviewHomework: async ({ adminLogin }, use) => {
    await use(async (courseId, homeworkId, review) => {
      await reviewHomework(adminLogin, courseId, homeworkId, review);
    });
  },
});
