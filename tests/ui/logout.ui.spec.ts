import { expect, test } from '@fixtures/index';
import { ROUTES } from '@ui/routes';

test.describe('TC-005: Sign Out', () => {
  test(
    'Student signs out from the header and stays logged out after a reload',
    {
      tag: ['@ui', '@regression', '@smoke'],
      annotation: { type: 'testcase', description: 'TC-005' },
    },
    async ({ coursesPage, newStudentSignUp }) => {
      const { header } = coursesPage;

      await test.step('Student opens the courses page and sees the name and Sign out', async () => {
        await coursesPage.openCourses();

        await expect(header.locators.username).toHaveText(newStudentSignUp.name);
        await expect(header.locators.signOutButton).toBeVisible();
      });

      await test.step('Student clicks Sign out and lands on the login page', async () => {
        await coursesPage.header.signOut();

        await expect.poll(() => coursesPage.currentPath()).toBe(ROUTES.auth.signIn);
      });

      await test.step('Header shows a logged-out user', async () => {
        await expect(header.locators.loginButton).toBeVisible();
        await expect(header.locators.signUpButton).toBeVisible();
        await expect(header.locators.username).toBeHidden();
        await expect(header.locators.signOutButton).toBeHidden();
      });

      await test.step('Student reloads the page and is still logged out', async () => {
        await coursesPage.reloadPage();

        await expect(header.locators.loginButton).toBeVisible();
        await expect(header.locators.signOutButton).toBeHidden();
      });
    },
  );
});
