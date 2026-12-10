import { test as authTest } from '@fixtures/auth';
import type { Page } from '@playwright/test';
import { CourseLearnPage } from '@ui/pages/CourseLearnPage/CourseLearnPage';
import { CourseProgramPage } from '@ui/pages/CourseProgramPage/CourseProgramPage';
import { DashboardPage } from '@ui/pages/DashboardPage/DashboardPage';

type PageFixtures = {
  studentPage: Page;
  courseProgramPage: CourseProgramPage;
  courseLearnPage: CourseLearnPage;
  dashboardPage: DashboardPage;
};

export const test = authTest.extend<PageFixtures>({
  studentPage: async ({ pageAs }, use) => {
    await use(await pageAs('student'));
  },
  courseProgramPage: async ({ studentPage }, use) => {
    const courseProgramPage = new CourseProgramPage(studentPage);
    await use(courseProgramPage);
  },
  courseLearnPage: async ({ studentPage }, use) => {
    await use(new CourseLearnPage(studentPage));
  },

  dashboardPage: async ({ studentPage }, use) => {
    await use(new DashboardPage(studentPage));
  },
});
