import { test as authTest } from '@fixtures/auth';
import type { Page } from '@playwright/test';
import { CourseLearnPage } from '@ui/pages/CourseLearnPage/CourseLearnPage';
import { CourseProgramPage } from '@ui/pages/CourseProgramPage/CourseProgramPage';
import { CoursesPage } from '@ui/pages/CoursesPage/CoursesPage';
import { DashboardPage } from '@ui/pages/DashboardPage/DashboardPage';
import { LoginPage } from '@ui/pages/LoginPage/LoginPage';
import { SignUpPage } from '@ui/pages/SignUpPage/SignUpPage';

type PageFixtures = {
  studentPage: Page;
  courseProgramPage: CourseProgramPage;
  courseLearnPage: CourseLearnPage;
  coursesPage: CoursesPage;
  dashboardPage: DashboardPage;
  loginPage: LoginPage;
  signUpPage: SignUpPage;
};

export const test = authTest.extend<PageFixtures>({
  studentPage: async ({ pageAs, newStudentSignUp }, use) => {
    await use(await pageAs(newStudentSignUp));
  },
  courseProgramPage: async ({ studentPage }, use) => {
    const courseProgramPage = new CourseProgramPage(studentPage);
    await use(courseProgramPage);
  },
  courseLearnPage: async ({ studentPage }, use) => {
    await use(new CourseLearnPage(studentPage));
  },
  coursesPage: async ({ studentPage }, use) => {
    await use(new CoursesPage(studentPage));
  },

  dashboardPage: async ({ studentPage }, use) => {
    await use(new DashboardPage(studentPage));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  signUpPage: async ({ page }, use) => {
    await use(new SignUpPage(page));
  },
});
