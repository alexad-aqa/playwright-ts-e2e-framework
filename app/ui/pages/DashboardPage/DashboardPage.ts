import { BasePage } from '@ui/pages/BasePage';
import { CourseCardComponent } from '@ui/components/CourseCardComponent/CourseCardComponent';
import { DashboardPageLocators } from './DashboardPageLocators';
import { ROUTES } from '@ui/routes';
import type { Page } from '@playwright/test';

export class DashboardPage extends BasePage {
  readonly locators: DashboardPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new DashboardPageLocators(page.locator('body'));
  }

  async openDashboard(): Promise<void> {
    await this.page.goto(ROUTES.dashboard);
  }

  courseCard(title: string): CourseCardComponent {
    return new CourseCardComponent(this.locators.courseCardByTitle(title));
  }
}
