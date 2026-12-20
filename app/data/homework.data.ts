import { faker } from '@faker-js/faker';

export type HomeworkPayload = {
  content: string;
};

export const buildHomeworkText = (overrides: Partial<HomeworkPayload> = {}): HomeworkPayload => ({
  content: faker.lorem.sentences(2),
  ...overrides,
});

export const buildHomeworkLink = (overrides: Partial<HomeworkPayload> = {}): HomeworkPayload => ({
  content: faker.internet.url(),
  ...overrides,
});
