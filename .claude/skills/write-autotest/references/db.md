# DB tests (`tests/db/*.db.spec.ts`)

Check what the app stored, by reading its SQLite file after an API action. The DB client is read-only. The reference is `tests/db/sign-up.db.spec.ts` (TC-004).

## Building blocks

- Fixture `userDb` (`app/fixtures/db.ts`) with queries from `app/db/UserQueries.ts` (`findByEmail`, `countSessions`). Add a new query to `app/db/` when a case needs another table. Keep it read-only.
- The action that writes the data goes through the API (controller, helper or fixture). The DB is only for checking.
- `DATABASE_PATH` is set by `ENV=webserver` automatically. Never read it from `.env.*` files.

## Pattern

```ts
import { newUserData } from '@data/new-users.data';
import { expect, test } from '@fixtures/index';
import { deleteStudent } from '@helpers/user.helper';

test.describe('TC-0xx: <title>', { tag: ['@db', '@regression'] }, () => {
  test(
    '<unique test title>',
    { annotation: { type: 'testcase', description: 'TC-0xx' } },
    async ({ request, adminLogin, userDb }) => {
      // 1. create through the API, remember the id
      // 2. try { check rows with userDb } finally { delete through the API }
      // 3. check the rows are gone
    },
  );
});
```

## Rules specific to DB

- Check exact stored values, such as lowercase email, role, hashed password format, and row counts.
- Do not assert on a plain password or other secrets. Assert the format or that the value does not contain the input.
- Delete what you created in `finally`, then assert it is gone.
