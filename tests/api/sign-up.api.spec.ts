import { UserController } from '@api/controllers/UserController';
import { signUpTestData } from '@data/sign-up.data';
import { test } from '@fixtures/index';
import { deleteStudent } from '@helpers/user.helper';

test.describe(
  'TC-003: Sign up (DDT)',
  {
    tag: ['@api', '@regression'],
    annotation: { type: 'testcase', description: 'TC-003' },
  },
  () => {
    for (const { id, description, payload, verify } of signUpTestData) {
      test(`Sign up case ${id}: ${description}`, async ({ request, adminLogin }) => {
        const response = await new UserController(request).signUp(payload);
        await deleteStudent(adminLogin, response);

        await verify(response);
      });
    }
  },
);
