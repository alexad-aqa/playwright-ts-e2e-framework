import { faker } from '@faker-js/faker';
import type {
  BaseExercisePayload,
  CodePayload,
  QuizPayload,
} from '@api/controllers/ExercisesController.js';

const buildBase = (): BaseExercisePayload => ({
  title: `${faker.word.words(2)} ${faker.string.alphanumeric(5)}`,
  prompt: faker.lorem.sentence(),
});

export const buildQuizExercise = (overrides: Partial<QuizPayload> = {}): QuizPayload => ({
  ...buildBase(),
  kind: 'QUIZ',
  options: [faker.word.noun(), faker.word.noun()],
  answer: 0,
  ...overrides,
});

export const buildCodeExercise = (overrides: Partial<CodePayload> = {}): CodePayload => ({
  ...buildBase(),
  kind: 'CODE',
  starter: 'function solve(a, b) {\n  return a + b;\n}',
  tests: [{ input: [2, 3], expected: 5 }],
  ...overrides,
});
