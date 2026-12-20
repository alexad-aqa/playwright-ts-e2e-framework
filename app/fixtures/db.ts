import { DbClient } from '@db/DbClient';
import { UserQueries } from '@db/UserQueries';
import { test as base } from '@playwright/test';

export const test = base.extend<{ userDb: UserQueries }>({
  // Playwright requires a destructuring pattern here, even when no fixtures are used.
  // eslint-disable-next-line no-empty-pattern
  userDb: async ({}, use) => {
    const client = new DbClient();
    await use(new UserQueries(client));
    client.close();
  },
});
