import { API_ERRORS } from '@api/errorMessages';
import { DEFAULT_USERS } from '@data/default-users.data';
import { newUserData } from '@data/new-users.data';
import { expect, type APIResponse } from '@playwright/test';

export type SignUpTestCase = {
  id: number;
  description: string;
  payload: { name: string; email: string; password: string };
  verify: (response: APIResponse) => Promise<void>;
};

const validUser = newUserData();

export const signUpTestData: SignUpTestCase[] = [
  {
    id: 1,
    description: 'valid name, email and password',
    payload: validUser,
    verify: async (response) => {
      expect(response.status()).toBe(201);
      expect(await response.json()).toMatchObject({
        user: { name: validUser.name, email: validUser.email, role: 'STUDENT' },
      });
    },
  },
  {
    id: 2,
    description: 'name of 1 character',
    payload: { ...validUser, name: 'A' },
    verify: async (response) => {
      expect(response.status()).toBe(400);
      expect(await response.json()).toMatchObject({ error: API_ERRORS.auth.nameIncorrectFormat });
    },
  },
  {
    id: 3,
    description: 'name of spaces only',
    payload: { ...validUser, name: '   ' },
    verify: async (response) => {
      expect(response.status()).toBe(400);
      expect(await response.json()).toMatchObject({ error: API_ERRORS.auth.nameIncorrectFormat });
    },
  },
  {
    id: 4,
    description: 'badly formed email',
    payload: { ...validUser, email: 'user@' },
    verify: async (response) => {
      expect(response.status()).toBe(400);
      expect(await response.json()).toMatchObject({ error: API_ERRORS.auth.emailIncorrectFormat });
    },
  },
  {
    id: 5,
    description: 'password of 7 characters',
    payload: { ...validUser, password: 'Short1!' },
    verify: async (response) => {
      expect(response.status()).toBe(400);
      expect(await response.json()).toMatchObject({ error: API_ERRORS.auth.passwordTooShort });
    },
  },
  {
    id: 6,
    description: 'email already registered',
    payload: { ...validUser, email: DEFAULT_USERS.defaultStudent.email },
    verify: async (response) => {
      expect(response.status()).toBe(409);
      expect(await response.json()).toMatchObject({
        error: API_ERRORS.auth.emailAlreadyRegistered,
      });
    },
  },
];
