import { API_ENDPOINTS } from '@api/endpoints.js';
import { getRequiredEnv } from '@config/env.js';
import { TEST_USERS, type Role } from '@data/testUsersData.js';
import { expect, type APIRequestContext } from '@playwright/test';

export class UserController {
  constructor(private request: APIRequestContext) {}

  async loginUserApi(credentials: { email: string; password: string }) {
    return this.request.post(API_ENDPOINTS.auth.signIn, {
      data: credentials,
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }

  async loginAs(role: Role) {
    const response = await this.loginUserApi(TEST_USERS[role]);
    await expect(response).toBeOK();
    return response;
  }
}
