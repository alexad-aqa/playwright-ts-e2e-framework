import type { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { SignUpPageLocators } from './SignUpPageLocators';
import { SignUpPageSteps } from './SignUpPageSteps';

export class SignUpPage extends BasePage {
  readonly locators: SignUpPageLocators;
  readonly steps: SignUpPageSteps;
  constructor(page: Page) {
    super(page);
    this.locators = new SignUpPageLocators(page.locator('body'));
    this.steps = new SignUpPageSteps(this);
  }

  async fillUsername(username: string): Promise<void> {
    await this.locators.signUpNameInput.fill(username);
  }

  async fillEmail(email: string): Promise<void> {
    await this.locators.signUpEmailInput.fill(email);
  }

  async fillPassword(password: string): Promise<void> {
    await this.locators.signUpPasswordInput.fill(password);
  }

  async submit(): Promise<void> {
    await this.locators.signUpButton.click();
  }
}
