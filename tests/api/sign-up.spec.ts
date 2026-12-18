import { UserController } from '@api/controllers/UserController';
import { signUpTestData } from '@data/signUpData';
import { test } from '@fixtures/index';
import { deleteCreatedStudent } from '@helpers/user.helper';

test.describe('TC-003: Sign up (DDT)', { tag: ['@api', '@regression'] }, () => {
  for (const { id, description, payload, verify } of signUpTestData) {
    test(`Sign up case ${id}: ${description}`, async ({ request, adminLogin }) => {
      const response = await new UserController(request).signUp(payload);
      await deleteCreatedStudent(adminLogin, response);

      await verify(response);
    });
  }
});
