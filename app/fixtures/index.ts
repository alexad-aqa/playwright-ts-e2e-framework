import { test as authTest, expect } from '@fixtures/auth';
import { test as pagesTest } from '@fixtures/pages';
import { test as coursesTest } from '@fixtures/courses';
import { test as enrollmentTest } from '@fixtures/enrollment';
import { mergeTests } from '@playwright/test';

export const test = mergeTests(authTest, coursesTest, enrollmentTest, pagesTest);

export { expect };
