import { getRequiredEnv } from '@config/env.js';

export type Role = 'admin' | 'student';

export const TEST_USERS: Record<Role, { email: string; password: string }> = {
  admin: {
    email: getRequiredEnv('ADMIN_EMAIL'),
    password: getRequiredEnv('ADMIN_PASSWORD'),
  },
  student: {
    email: getRequiredEnv('STUDENT_EMAIL'),
    password: getRequiredEnv('STUDENT_PASSWORD'),
  },
};
