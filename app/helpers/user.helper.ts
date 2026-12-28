import { UserController, type Credentials } from '@api/controllers/UserController';
import { DEFAULT_USERS, type Role } from '@data/default-users.data';
import { newUserData } from '@data/new-users.data';
import { expect, type APIRequestContext, type APIResponse } from '@playwright/test';

export async function loginAs(request: APIRequestContext, user: Role | Credentials) {
  const { email, password } = typeof user === 'string' ? DEFAULT_USERS[user] : user;
  const response = await new UserController(request).login({ email, password });
  await expect(response).toBeOK();
  return response;
}

/** Reads the new account's id from a successful sign-up response. */
async function userIdFromSignUp(signUpResponse: APIResponse) {
  const { user } = (await signUpResponse.json()) as { user: { id: string } };
  expect(user.id, 'sign-up response should contain user id').toBeTruthy();
  return user.id;
}

export async function signUpStudent(request: APIRequestContext, data = newUserData()) {
  const response = await new UserController(request).signUp(data);
  await expect(response).toBeOK();
  return { ...data, id: await userIdFromSignUp(response) };
}

/**
 * Deletes a student by id, or the account a sign-up response created.
 * A failed sign-up created no account, so there is nothing to delete.
 */
export async function deleteStudent(adminRequest: APIRequestContext, user: string | APIResponse) {
  if (typeof user !== 'string' && !user.ok()) return;
  const userId = typeof user === 'string' ? user : await userIdFromSignUp(user);
  const response = await new UserController(adminRequest).deleteUser(userId);
  await expect(response).toBeOK();
}
