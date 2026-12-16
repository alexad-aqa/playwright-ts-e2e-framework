import { faker } from '@faker-js/faker';
import type { ChapterPayload, ChapterUpdatePayload } from '@api/controllers/ChaptersController.js';

export const buildChapterUpdate = (
  overrides: Partial<ChapterPayload> = {},
): ChapterUpdatePayload => ({
  title: `${faker.word.words(2)} ${faker.string.alphanumeric(5)}`,
  notes: faker.lorem.paragraph(),
  video_url: 'https://youtu.be/D4hAVemuQXY?si=C6DqTDIQs_gKGsFO',
  homework: faker.lorem.sentence(),
  published: false,
  ...overrides,
});

export const buildChapter = (overrides: Partial<ChapterPayload> = {}): ChapterPayload => ({
  title: `${faker.word.words(2)} ${faker.string.alphanumeric(5)}`,
  published: false,
  ...overrides,
});
