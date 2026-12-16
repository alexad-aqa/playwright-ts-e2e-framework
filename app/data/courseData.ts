import { faker } from '@faker-js/faker';
import type { CoursePayload } from '@api/controllers/CoursesController.js';

export const buildCourse = (overrides: Partial<CoursePayload> = {}): CoursePayload => ({
  title: `${faker.company.catchPhrase()} ${faker.string.alphanumeric(5)}`,
  description: faker.lorem.sentence(),
  category: 'aqa',
  published: false,
  ...overrides,
});
