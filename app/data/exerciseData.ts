import { faker } from '@faker-js/faker';

type BaseExercisePayload = {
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
