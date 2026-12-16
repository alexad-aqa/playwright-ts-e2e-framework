import type { Locator } from '@playwright/test';
import { BaseLocators } from '../BaseLocators';

export class CourseProgramPageLocators extends BaseLocators {
  readonly enrollInCourseButton: Locator;
  readonly proceedToLearningButton: Locator;

  constructor(root: Locator) {
    super(root);
    this.enrollInCourseButton = root.getByRole('button', { name: 'Записатися на курс' });
    this.proceedToLearningButton = root.getByRole('link', { name: 'Перейти до навчання' });
  }
}
