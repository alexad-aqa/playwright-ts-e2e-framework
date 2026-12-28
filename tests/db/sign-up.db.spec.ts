import { newUserData } from '@data/new-users.data';
import { expect, test } from '@fixtures/index';
import { deleteStudent, signUpStudent } from '@helpers/user.helper';

test.describe(
  'TC-004: Sign (DB check)',
  {
    tag: ['@db', '@regression'],
    annotation: { type: 'testcase', description: 'TC-004' },
  },
  () => {
    test('Stores a lowercase email, role STUDENT and a hashed password', async ({
      request,
      adminLogin,
      userDb,
    }) => {
      const student = newUserData();
      const email = student.email.toLowerCase();
      const payload = { ...student, email: student.email.toUpperCase(), role: 'ADMIN' };

      const { id } = await signUpStudent(request, payload);

      try {
        const row = userDb.findByEmail(email);
        expect(row?.email).toBe(email);
        expect(row?.role).toBe('STUDENT');
        expect(row?.password).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
        expect(row?.password).not.toContain(payload.password);
        expect(userDb.countSessions(id)).toBe(1);
      } finally {
        await deleteStudent(adminLogin, id);
      }

      expect(userDb.findByEmail(email)).toBeUndefined();
      expect(userDb.countSessions(id)).toBe(0);
    });
  },
);
