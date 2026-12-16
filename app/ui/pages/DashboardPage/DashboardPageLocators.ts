import type { Locator } from '@playwright/test';
import { BaseLocators } from '../BaseLocators';

export class DashboardPageLocators extends BaseLocators {
  readonly courseCardList = this.root.getByTestId('dashboard-courses');
  readonly courseCard = this.root.getByTestId('dashboard-course-card');

  courseCardByTitle(title: string): Locator {
    return this.courseCard.filter({ hasText: title });
  }
}
