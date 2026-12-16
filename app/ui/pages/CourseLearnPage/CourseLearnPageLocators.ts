import type { Locator } from '@playwright/test';
import { BaseLocators } from '../BaseLocators';

const TEXT = {
  notesReadBadge: '✓ Конспект прочитано',
  homeworkReviewStatusBox: {
    accepted: 'Зараховано',
    pending: 'Очікує перевірки',
    rejected: 'Потрібне доопрацювання',
  },
  homeworkAcceptedBadge: '✓ Домашнє завдання зараховано',
};

export class CourseLearnPageLocators extends BaseLocators {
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

  constructor(root: Locator) {
    super(root);
    this.chapterNavigationList = this.root.locator('aside.chapter-nav').getByRole('link');
    this.chapterNavigationListItem = this.root.getByTestId('learn-chapter-link');
    this.chapterTitle = this.root.getByTestId('learn-chapter-title');
    this.notesTab = this.root.getByTestId('lesson-tab-notes');
    this.notesReadToggleButton = this.root.getByTestId('lesson-read-toggle');
    this.notesReadBadge = this.root.getByTestId('lesson-read-status');
    this.videoTab = this.root.getByTestId('lesson-tab-video');
    this.videoLink = this.root.getByTestId('lesson-video-link');
    this.homeworkTab = this.root.getByTestId('lesson-tab-homework');
    this.homeworkInput = this.root.getByTestId('lesson-homework-input');
    this.homeworkSubmitButton = this.root.getByTestId('lesson-homework-submit');
    this.homeworkSavedIndicator = this.root.getByTestId('form-success');
    this.homeworkStatusBox = this.root.getByTestId('lesson-submission');
    this.homeworkAcceptedBadge = this.root.getByTestId('lesson-homework-accepted');
    this.exerciseTab = this.root.getByTestId('lesson-tab-exercises');
    this.exerciseCard = this.root.getByTestId('exercise-card');
    this.exerciseTitle = this.root.getByTestId('exercise-title');
    this.exerciseAnswerOption = this.root.getByTestId('exercise-option');
    this.exerciseSubmitAnswerButton = this.root.getByTestId('exercise-check');
    this.exercisePassedBadge = this.root.getByTestId('exercise-passed');
    this.exerciseResultFeedback = this.root.getByTestId('exercise-result');
    this.nextChapterLink = this.root.getByTestId('learn-next-chapter');
    this.quizCard = this.exerciseCard.filter({ has: root.page().getByTestId('exercise-option') });
    this.codeCard = this.exerciseCard.filter({ has: root.page().getByTestId('exercise-code') });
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
      has: this.root
        .page()
        .getByTestId('lesson-submission-status')
        .filter({ hasText: TEXT.homeworkReviewStatusBox[status] }),
    });
  }
}
