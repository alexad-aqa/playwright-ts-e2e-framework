import { UserController } from '@api/controllers/UserController';
import { newUserData } from '@data/new-users.data';
import { expect, test } from '@fixtures/index';
import { deleteStudentById } from '@helpers/user.helper';

test.describe('TC-004: Sign (DB check)', { tag: ['@db', '@regression'] }, () => {
  test('Stores a lowercase email, role STUDENT and a hashed password', async ({
    request,
    adminLogin,
    userDb,
  }) => {
    const student = newUserData();
    const email = student.email.toLowerCase();
    const payload = { ...student, email: student.email.toUpperCase(), role: 'ADMIN' };

    const response = await new UserController(request).signUp(payload);
    expect(response.status()).toBe(201);
    const { user } = await response.json();

    try {
      const row = userDb.findByEmail(email);
      expect(row?.email).toBe(email);
      expect(row?.role).toBe('STUDENT');
      expect(row?.password).toMatch(/^[0-9a-f]{32}:[0-9a-f]{128}$/);
      expect(row?.password).not.toContain(payload.password);
      expect(userDb.countSessions(user.id)).toBe(1);
    } finally {
      await deleteStudentById(adminLogin, user.id);
    }

    expect(userDb.findByEmail(email)).toBeUndefined();
    expect(userDb.countSessions(user.id)).toBe(0);
  });
});
