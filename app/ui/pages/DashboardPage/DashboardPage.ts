import { BasePage } from '@ui/pages/BasePage';
import { DashboardPageLocators } from './DashboardPageLocators';
import { ROUTES } from '@ui/routes';
import type { Page } from '@playwright/test';

export class DashboardPage extends BasePage {
  readonly locators: DashboardPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new DashboardPageLocators(page);
  }

  async openDashboard(): Promise<void> {
    await this.page.goto(ROUTES.dashboard);
  }
}
