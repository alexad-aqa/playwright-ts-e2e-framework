import type { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { CoursesPageLocators } from './CoursesPageLocators';
import { ROUTES } from '@ui/routes';

export class CoursesPage extends BasePage {
  readonly locators: CoursesPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new CoursesPageLocators(page.locator('body'));
  }

  async openCourses(): Promise<void> {
    await this.page.goto(ROUTES.courses.list);
  }
}
