import { UserController } from '@api/controllers/UserController.js';
import type { Role } from '@data/testUsersData.js';
import {
  test as base,
  expect,
  type APIRequestContext,
  type BrowserContext,
  type Page,
} from '@playwright/test';

type AuthFixtures = {
  pageAs: (role: Role) => Promise<Page>;
  adminRequest: APIRequestContext;
  studentRequest: APIRequestContext;
};

export const test = base.extend<AuthFixtures>({
  pageAs: async ({ browser, baseURL }, use) => {
    const contexts: BrowserContext[] = [];

    await use(async (role) => {
      const context = await browser.newContext({ baseURL });
      contexts.push(context);

      await new UserController(context.request).loginAs(role);
      return context.newPage();
    });

    for (const context of contexts) {
      await context.close();
    }
  },

  adminRequest: async ({ playwright, baseURL }, use) => {
    const request = await playwright.request.newContext({ baseURL });
    await new UserController(request).loginAs('admin');
    await use(request);
    await request.dispose();
  },

  studentRequest: async ({ playwright, baseURL }, use) => {
    const request = await playwright.request.newContext({ baseURL });
    await new UserController(request).loginAs('student');
    await use(request);
    await request.dispose();
  },
});

export { expect };
