import type { Credentials } from '@api/controllers/UserController';
import { AUTH_FILES, type Role } from '@data/default-users.data';
import {
  test as base,
  expect,
  type APIRequestContext,
  type BrowserContext,
  type Page,
} from '@playwright/test';
import { deleteStudentById, loginAs, signUpStudent } from '@helpers/user.helper';

type AuthFixtures = {
  pageAs: (user: Role | Credentials) => Promise<Page>;
  adminLogin: APIRequestContext;
  defaultStudentLogin: APIRequestContext;
  newStudentSignUp: Awaited<ReturnType<typeof signUpStudent>>;
  newStudentLogin: APIRequestContext;
};

export const test = base.extend<AuthFixtures>({
  pageAs: async ({ browser, baseURL }, use) => {
    const contexts: BrowserContext[] = [];

    await use(async (user) => {
      const isDefaultUser = typeof user === 'string';
      const context = await browser.newContext({
        baseURL,
        storageState: isDefaultUser ? AUTH_FILES[user] : undefined,
      });
      contexts.push(context);

      if (!isDefaultUser) await loginAs(context.request, user);
      return context.newPage();
    });

    for (const context of contexts) {
      await context.close();
    }
  },

  adminLogin: async ({ playwright, baseURL }, use) => {
    const request = await playwright.request.newContext({
      baseURL,
      storageState: AUTH_FILES.admin,
    });
    await use(request);
    await request.dispose();
  },

  defaultStudentLogin: async ({ playwright, baseURL }, use) => {
    const request = await playwright.request.newContext({
      baseURL,
      storageState: AUTH_FILES.defaultStudent,
    });
    await use(request);
    await request.dispose();
  },

  newStudentSignUp: async ({ playwright, baseURL, adminLogin }, use) => {
    const request = await playwright.request.newContext({ baseURL });
    const student = await signUpStudent(request);
    await request.dispose();

    await use(student);

    await deleteStudentById(adminLogin, student.id);
  },

  newStudentLogin: async ({ playwright, baseURL, newStudentSignUp }, use) => {
    const request = await playwright.request.newContext({ baseURL });
    await loginAs(request, newStudentSignUp);
    await use(request);
    await request.dispose();
  },
});

export { expect };
