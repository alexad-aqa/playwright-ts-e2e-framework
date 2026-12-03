import { test, expect } from '@playwright/test';

function requireEnv(name: string): string {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required env variable: ${name}`);
  return value;
}

test.describe('Login Test', { tag: '@smoke' }, () => {
  test('Home Page has title', async ({ page }) => {
    await page.goto('/');
    console.log(page.url());
    await expect(page).toHaveTitle(/Dojo LMS Lite/);
  });

  test('User logged in as Student', async ({ page }) => {
    const email = requireEnv('STUDENT_EMAIL');
    const password = requireEnv('STUDENT_PASSWORD');
    await page.goto('/courses');
    console.log(page.url());
    await page.getByRole('link', { name: 'Увійти' }).click();
    await page.getByRole('textbox', { name: 'Email' }).click();
    await page.getByRole('textbox', { name: 'Email' }).fill(email);
    await page.getByRole('textbox', { name: 'Пароль' }).click();
    await page.getByRole('textbox', { name: 'Пароль' }).fill(password);
    await page.getByRole('button', { name: 'Увійти' }).click();
    await expect(page.getByText('Студент', { exact: true })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Моє навчання' })).toBeVisible();
    await expect(page.getByRole('button', { name: 'Вийти' })).toBeVisible();
  });
});
