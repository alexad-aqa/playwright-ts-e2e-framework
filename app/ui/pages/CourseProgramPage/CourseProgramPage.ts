import type { Page } from '@playwright/test';
import { BasePage } from '@ui/pages/BasePage';
import { CourseProgramPageLocators } from '@ui/pages/CourseProgramPage/CourseProgramPageLocators';
import { ROUTES } from '@ui/routes';

export class CourseProgramPage extends BasePage {
  readonly locators: CourseProgramPageLocators;

  constructor(page: Page) {
    super(page);
    this.locators = new CourseProgramPageLocators(page.locator('body'));
  }

  async openCourseProgram(courseId: string): Promise<void> {
    await this.page.goto(ROUTES.courses.byId(courseId));
  }

  async enrollInCourse(): Promise<void> {
    await this.locators.enrollInCourseButton.click();
  }

  async proceedToLearning(courseId: string, chapterId: string): Promise<void> {
    await this.locators.proceedToLearningButton.click();
    await this.page.waitForURL(ROUTES.learn.chapter(courseId, chapterId));
  }
}
