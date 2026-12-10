import type { Locator, Page } from '@playwright/test';

const TEXT = {
  notesReadBadge: '✓ Конспект прочитано',
  homeworkReviewStatusBox: {
    accepted: 'Зараховано',
    pending: 'Очікує перевірки',
    rejected: 'Потрібне доопрацювання',
  },
  homeworkAcceptedBadge: '✓ Домашнє завдання зараховано',
};

export class CourseLearnPageLocators {
  readonly chapterNavigationList: Locator;
  readonly chapterNavigationListItem: Locator;
  readonly chapterTitle: Locator;
  readonly notesReadToggleButton: Locator;
  readonly notesReadBadge: Locator;
  readonly notesTab: Locator;
  readonly videoTab: Locator;
  readonly videoLink: Locator;
  readonly homeworkTab: Locator;
  readonly homeworkInput: Locator;
  readonly homeworkSubmitButton: Locator;
  readonly homeworkSavedIndicator: Locator;
  readonly homeworkStatusBox: Locator;
  readonly homeworkAcceptedBadge: Locator;
  readonly exerciseTab: Locator;
  readonly exerciseCard: Locator;
  readonly quizCard: Locator;
  readonly codeCard: Locator;
  readonly exerciseTitle: Locator;
  readonly exerciseAnswerOption: Locator;
  readonly exerciseSubmitAnswerButton: Locator;
  readonly exercisePassedBadge: Locator;
  readonly exerciseResultFeedback: Locator;
  readonly nextChapterLink: Locator;

  constructor(private readonly page: Page) {
    this.chapterNavigationList = page.locator('aside.chapter-nav').getByRole('link');
    this.chapterNavigationListItem = page.getByTestId('learn-chapter-link');
    this.chapterTitle = page.getByTestId('learn-chapter-title');
    this.notesTab = page.getByTestId('lesson-tab-notes');
    this.notesReadToggleButton = page.getByTestId('lesson-read-toggle');
    this.notesReadBadge = page.getByTestId('lesson-read-status');
    this.videoTab = page.getByTestId('lesson-tab-video');
    this.videoLink = page.getByTestId('lesson-video-link');
    this.homeworkTab = page.getByTestId('lesson-tab-homework');
    this.homeworkInput = page.getByTestId('lesson-homework-input');
    this.homeworkSubmitButton = page.getByTestId('lesson-homework-submit');
    this.homeworkSavedIndicator = page.getByTestId('form-success');
    this.homeworkStatusBox = page.getByTestId('lesson-submission');
    this.homeworkAcceptedBadge = page.getByTestId('lesson-homework-accepted');
    this.exerciseTab = page.getByTestId('lesson-tab-exercises');
    this.exerciseCard = page.getByTestId('exercise-card');
    this.quizCard = this.exerciseCard.filter({ has: page.getByTestId('exercise-option') });
    this.codeCard = this.exerciseCard.filter({ has: page.getByTestId('exercise-code') });
    this.exerciseTitle = page.getByTestId('exercise-title');
    this.exerciseAnswerOption = page.getByTestId('exercise-option');
    this.exerciseSubmitAnswerButton = page.getByTestId('exercise-check');
    this.exercisePassedBadge = page.getByTestId('exercise-passed');
    this.exerciseResultFeedback = page.getByTestId('exercise-result');
    this.nextChapterLink = page.getByTestId('learn-next-chapter');
  }

  chapterByTitle(title: string): Locator {
    return this.chapterNavigationListItem.filter({ hasText: title });
  }

  quizOption(card: Locator, correctAnswer: number): Locator {
    return card.getByTestId('exercise-option').nth(correctAnswer);
  }

  quizSubmitButton(card: Locator): Locator {
    return card.getByTestId('exercise-check');
  }

  quizPassedBadge(card: Locator): Locator {
    return card.getByTestId('exercise-passed');
  }

  homeworkReviewStatus(status: keyof typeof TEXT.homeworkReviewStatusBox): Locator {
    return this.homeworkStatusBox.filter({
      has: this.page
        .getByTestId('lesson-submission-status')
        .filter({ hasText: TEXT.homeworkReviewStatusBox[status] }),
    });
  }
}
