import { getRequiredEnv } from '@config/env.js';

export type Role = 'admin' | 'defaultStudent';

export const AUTH_FILES: Record<Role, string> = {
  admin: 'playwright/.auth/admin.json',
  defaultStudent: 'playwright/.auth/defaultStudent.json',
};

export const DEFAULT_USERS: Record<Role, { email: string; password: string }> = {
  admin: {
    email: getRequiredEnv('ADMIN_EMAIL'),
    password: getRequiredEnv('ADMIN_PASSWORD'),
  },
  defaultStudent: {
    email: getRequiredEnv('STUDENT_EMAIL'),
    password: getRequiredEnv('STUDENT_PASSWORD'),
  },
};
