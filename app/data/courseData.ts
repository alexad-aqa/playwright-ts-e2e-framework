import { faker } from '@faker-js/faker';

export type CoursePayload = {
  title: string;
  description: string;
  category: string;
  published: boolean;
};

export const buildCourse = (overrides: Partial<CoursePayload> = {}): CoursePayload => ({
  title: `${faker.company.catchPhrase()} ${faker.string.alphanumeric(5)}`,
  description: faker.lorem.sentence(),
  category: 'aqa',
  published: false,
  ...overrides,
});
