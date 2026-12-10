import type { Page, Locator } from '@playwright/test';

export class CourseProgramPageLocators {
  readonly enrollInCourseButton: Locator;
  readonly proceedToLearningButton: Locator;

  constructor(page: Page) {
    this.enrollInCourseButton = page.getByRole('button', { name: 'Записатися на курс' });
    this.proceedToLearningButton = page.getByRole('link', { name: 'Перейти до навчання' });
  }
}
