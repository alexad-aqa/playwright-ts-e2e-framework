import { test } from '@fixtures/index';
import { loginTestData } from '@data/login.data';

test.describe('TC-002: Login (DDT)', () => {
  for (const { id, description, formInfo, verify } of loginTestData) {
    test(
      `Login case ${id}: ${description}`,
      { tag: ['@ui', '@regression', '@smoke'] },
      async ({ loginPage }) => {
        await loginPage.open();
        await loginPage.steps.submitLoginForm(formInfo.email, formInfo.password);
        await verify(loginPage);
      },
    );
  }
});
