import { expect, type Page } from '@playwright/test';
import { BasePage } from '@ui/pages/BasePage';
import { CourseLearnPageLocators } from '@ui/pages/CourseLearnPage/CourseLearnPageLocators';
import { CourseLearnPageSteps } from '@ui/pages/CourseLearnPage/CourseLearnPageSteps';
import { ROUTES } from '@ui/routes';

export class CourseLearnPage extends BasePage {
  readonly locators: CourseLearnPageLocators;
  readonly steps: CourseLearnPageSteps;

  constructor(page: Page) {
    super(page);
    this.locators = new CourseLearnPageLocators(page.locator('body'));
    this.steps = new CourseLearnPageSteps(this);
  }

  async openLearnPage(courseId: string, chapterId: string): Promise<void> {
    await this.page.goto(ROUTES.learn.chapter(courseId, chapterId));
  }

  async openChapter(title: string): Promise<void> {
    await this.locators.chapterByTitle(title).click();
    await this.locators.chapterTitle.filter({ hasText: title }).waitFor();
  }

  async goToNotesTab(): Promise<void> {
    await this.locators.notesTab.click();
  }

  async markNotesAsRead(): Promise<void> {
    await this.locators.notesReadToggleButton.click();
  }

  async goToVideoTab(): Promise<void> {
    await this.locators.videoTab.click();
  }

  async openVideo(): Promise<void> {
    await this.locators.videoLink.click();
  }

  async goToHomeworkTab(): Promise<void> {
    await this.locators.homeworkTab.click();
  }

  async provideHomework(content: string): Promise<void> {
    await this.locators.homeworkInput.fill(content);
  }

  async clickSubmitHomework(): Promise<void> {
    await this.locators.homeworkSubmitButton.click();
  }

  async submitHomework(): Promise<string> {
    const responsePromise = this.page.waitForResponse(
      (res) =>
        res.request().method() === 'POST' &&
        /\/chapters\/[^/]+\/homework$/.test(new URL(res.url()).pathname),
    );
    await this.locators.homeworkSubmitButton.click();

    const response = await responsePromise;
    expect(response.ok()).toBeTruthy();
    const { id } = (await response.json()) as { id: string };
    return id;
  }

  async goToExerciseTab(): Promise<void> {
    await this.locators.exerciseTab.click();
  }

  async selectAnswerOption(): Promise<void> {
    await this.locators.exerciseAnswerOption.check();
  }

  async submitAnswer(): Promise<void> {
    await this.locators.exerciseSubmitAnswerButton.click();
  }

  async completeQuiz(correctAnswers: number[]): Promise<void> {
    await this.goToExerciseTab();

    const cards = this.locators.quizCard;
    await expect(cards).toHaveCount(correctAnswers.length);

    for (const [index, correctAnswer] of correctAnswers.entries()) {
      const card = cards.nth(index);

      await this.locators.quizOption(card, correctAnswer).check();
      await this.locators.quizSubmitButton(card).click();
      await expect(this.locators.quizPassedBadge(card)).toBeVisible();
    }
  }

  async proceedToNextChapter(): Promise<void> {
    await this.locators.nextChapterLink.click();
  }
}
