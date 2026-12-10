import { faker } from '@faker-js/faker';

export type ChapterPayload = {
  title: string;
  published: boolean;
  notes?: string;
  video_url?: string;
  homework?: string;
};

export type ChapterUpdatePayload = Partial<ChapterPayload>;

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
