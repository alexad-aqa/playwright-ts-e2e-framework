import type { DbClient } from './DbClient';

export type UserRow = {
  id: string;
  name: string;
  email: string;
  password: string;
  role: 'STUDENT' | 'ADMIN';
};

export class UserQueries {
  constructor(private readonly db: DbClient) {}

  findByEmail(email: string) {
    return this.db.all<UserRow>('SELECT * FROM users WHERE email = ?', email)[0];
  }

  countSessions(userId: string) {
    return this.db.all<{ total: number }>(
      'SELECT count(*) AS total FROM sessions WHERE user_id = ?',
      userId,
    )[0]?.total;
  }
}
