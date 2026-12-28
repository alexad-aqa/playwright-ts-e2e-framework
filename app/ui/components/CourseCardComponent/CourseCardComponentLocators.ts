import type { Locator } from '@playwright/test';
import { BaseLocators } from '@ui/pages/BaseLocators';

const TEXT = {
  status: {
    completed: 'Завершено',
    inProgress: 'У процесі',
  },
  chaptersCompletion: (completed: number, total: number) =>
    `Завершено розділів: ${completed} / ${total}`,
};

export class CourseCardComponentLocators extends BaseLocators {
  readonly title = this.root.getByTestId('dashboard-course-title');
  readonly statusBadge = this.root.getByTestId('dashboard-course-status');
  readonly chapters = this.root.getByTestId('dashboard-course-chapters');
  readonly progressBar = this.root.getByTestId('dashboard-course-progress');
  readonly progressPercent = this.root.getByTestId('dashboard-course-percent');

  status(status: keyof typeof TEXT.status): Locator {
    return this.statusBadge.filter({ hasText: TEXT.status[status] });
  }

  chaptersProgress(completed: number, total: number): Locator {
    return this.chapters.filter({ hasText: TEXT.chaptersCompletion(completed, total) });
  }

  progressPercentage(percent: number): Locator {
    return this.progressPercent.filter({ hasText: new RegExp(`^${percent}%$`) });
  }
}
