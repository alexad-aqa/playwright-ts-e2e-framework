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

export async function signUpStudent(request: APIRequestContext, data = newUserData()) {
  const response = await new UserController(request).signUp(data);
  await expect(response).toBeOK();
  const { user } = (await response.json()) as { user: { id: string } };
  return { ...data, id: user.id };
}

export async function deleteStudentById(adminRequest: APIRequestContext, userId: string) {
  const response = await new UserController(adminRequest).deleteUser(userId);
  await expect(response).toBeOK();
}

/** Cleans up after a sign-up attempt. Does nothing if no account was created. */
export async function deleteStudentIfSignedUp(
  adminRequest: APIRequestContext,
  signUpResponse: APIResponse,
) {
  if (!signUpResponse.ok()) return;
  const { user } = (await signUpResponse.json()) as { user: { id: string } };
  await deleteStudentById(adminRequest, user.id);
}
