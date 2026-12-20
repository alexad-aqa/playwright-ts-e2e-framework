import { getRequiredEnv } from '@config/env';
import { AUTH_FILES, type Role } from '@data/default-users.data';
import { loginAs } from '@helpers/user.helper';
import { expect, test as setup } from '@playwright/test';

const SESSION_COOKIE = 'dojo_session';

for (const role of Object.keys(AUTH_FILES) as Role[]) {
  setup(`authenticate ${role}`, async ({ request }) => {
    getRequiredEnv('BASE_URL');

    await loginAs(request, role);

    const { cookies } = await request.storageState();
    const session = cookies.find((cookie) => cookie.name === SESSION_COOKIE);
    expect(
      session?.value,
      `Login as ${role} did not return the ${SESSION_COOKIE} cookie`,
    ).toBeTruthy();

    await request.storageState({ path: AUTH_FILES[role] });
  });
}
