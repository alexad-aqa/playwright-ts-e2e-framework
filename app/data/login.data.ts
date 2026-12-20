import { DEFAULT_USERS } from '@data/default-users.data';
import { faker } from '@faker-js/faker';
import { expect } from '@playwright/test';
import type { LoginPage } from '@ui/pages/LoginPage/LoginPage';

export type LoginTestCase = {
  id: number;
  description: string;
  formInfo: { email: string; password: string };
  verify: (loginPage: LoginPage) => Promise<void>;
};

const { email, password } = DEFAULT_USERS.defaultStudent;

export const loginTestData: LoginTestCase[] = [
  {
    id: 1,
    description: 'valid email and password',
    formInfo: { email, password },
    verify: async ({ header }) => {
      await expect(header.locators.signOutButton).toBeVisible();
      await expect(header.locators.username).toBeVisible();
    },
  },
  {
    id: 2,
    description: 'empty email and password',
    formInfo: { email: '', password: '' },
    verify: async ({ locators }) => {
      await expect(locators.loginEmailInput).not.toHaveJSProperty('validationMessage', '');
      await expect(locators.loginPasswordInput).not.toHaveJSProperty('validationMessage', '');
    },
  },
  {
    id: 3,
    description: 'empty email',
    formInfo: { email: '', password },
    verify: async ({ locators }) => {
      await expect(locators.loginEmailInput).not.toHaveJSProperty('validationMessage', '');
    },
  },
  {
    id: 4,
    description: 'empty password',
    formInfo: { email, password: '' },
    verify: async ({ locators }) => {
      await expect(locators.loginPasswordInput).not.toHaveJSProperty('validationMessage', '');
    },
  },
  {
    id: 5,
    description: 'badly formed email',
    formInfo: { email: 'user@', password },
    verify: async ({ locators }) => {
      await expect(locators.loginEmailInput).not.toHaveJSProperty('validationMessage', '');
    },
  },
  {
    id: 6,
    description: 'password shorter than 8 characters',
    formInfo: { email, password: 'Short1!' },
    verify: async ({ locators }) => {
      await expect(locators.loginPasswordInput).not.toHaveJSProperty('validationMessage', '');
    },
  },
  {
    id: 7,
    description: 'unknown email (Server Validation)',
    formInfo: { email: faker.internet.email(), password: 'Any-pass-2026!' },
    verify: async ({ locators }) => {
      await expect(locators.errorMessage('invalidCredentials')).toBeVisible();
    },
  },
  {
    id: 8,
    description: 'wrong password (Server Validation)',
    formInfo: { email, password: 'Wrong-pass-2026!' },
    verify: async ({ locators }) => {
      await expect(locators.errorMessage('invalidCredentials')).toBeVisible();
    },
  },
];
