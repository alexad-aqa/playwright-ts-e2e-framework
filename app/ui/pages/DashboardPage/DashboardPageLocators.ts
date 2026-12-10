import type { Locator, Page } from '@playwright/test';

const TEXT = {
  courseStatusBadge: {
    completed: 'Завершено',
    inProgress: 'У процесі',
  },
  courseChaptersCompletion: (completed: number, total: number) =>
    `Завершено розділів: ${completed} / ${total}`,
};

export class DashboardPageLocators {
  readonly courseCardList: Locator;
  readonly courseCard: Locator;
  readonly courseStatusBadge: Locator;
  readonly courseTitle: Locator;
  readonly courseChapters: Locator;
  readonly courseProgressBar: Locator;
  readonly courseProgressPercent: Locator;

  constructor(private readonly page: Page) {
    this.courseCardList = page.getByTestId('dashboard-courses');
    this.courseCard = page.getByTestId('dashboard-course-card');
    this.courseStatusBadge = page.getByTestId('dashboard-course-status');
    this.courseTitle = page.getByTestId('dashboard-course-title');
    this.courseChapters = page.getByTestId('dashboard-course-chapters');
    this.courseProgressBar = page.getByTestId('dashboard-course-progress');
    this.courseProgressPercent = page.getByTestId('dashboard-course-percent');
  }

  courseCardByTitle(title: string): Locator {
    return this.courseCard.filter({ hasText: title });
  }

  courseStatus(title: string, status: keyof typeof TEXT.courseStatusBadge): Locator {
    return this.courseCardByTitle(title)
      .locator(this.courseStatusBadge)
      .filter({ hasText: TEXT.courseStatusBadge[status] });
  }

  courseChaptersProgress(title: string, completed: number, total: number): Locator {
    return this.courseCardByTitle(title)
      .locator(this.courseChapters)
      .filter({ hasText: TEXT.courseChaptersCompletion(completed, total) });
  }

  courseProgressPercentage(title: string, percent: number): Locator {
    return this.courseCardByTitle(title)
      .locator(this.courseProgressPercent)
      .filter({ hasText: new RegExp(`^${percent}%$`) });
  }
}
