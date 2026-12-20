import { getRequiredEnv } from '@config/env';
import { DatabaseSync, type SQLInputValue } from 'node:sqlite';

export class DbClient {
  private readonly db = new DatabaseSync(getRequiredEnv('DATABASE_PATH'), { readOnly: true });

  all<T>(sql: string, ...params: SQLInputValue[]): T[] {
    return this.db.prepare(sql).all(...params) as unknown as T[];
  }

  close() {
    this.db.close();
  }
}
