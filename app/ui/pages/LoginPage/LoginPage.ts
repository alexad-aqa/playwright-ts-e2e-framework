import type { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { LoginPageLocators } from './LoginPageLocators';
import { LoginPageSteps } from './LoginPageSteps';
import { ROUTES } from '@ui/routes';

export class LoginPage extends BasePage {
  readonly locators: LoginPageLocators;
  readonly steps: LoginPageSteps;
  constructor(page: Page) {
    super(page);
    this.locators = new LoginPageLocators(page.locator('body'));
    this.steps = new LoginPageSteps(this);
  }

  async open(): Promise<void> {
    await this.page.goto(ROUTES.auth.signIn);
  }

  async fillEmail(email: string): Promise<void> {
    await this.locators.loginEmailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.locators.loginPasswordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.locators.loginButton.click();
  }
}
