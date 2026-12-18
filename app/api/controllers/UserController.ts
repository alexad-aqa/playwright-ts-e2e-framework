import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { type APIRequestContext } from '@playwright/test';

export type Credentials = { email: string; password: string };

export class UserController {
  constructor(private request: APIRequestContext) {}

  async login(credentials: Credentials) {
    return this.request.post(API_ENDPOINTS.auth.signIn, {
      data: credentials,
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }

  async signUp(data: { name: string; email: string; password: string }) {
    return this.request.post(API_ENDPOINTS.auth.signUp, {
      data,
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }

  async deleteUser(userId: string) {
    return this.request.delete(API_ENDPOINTS.users.byId(userId), {
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }
}
