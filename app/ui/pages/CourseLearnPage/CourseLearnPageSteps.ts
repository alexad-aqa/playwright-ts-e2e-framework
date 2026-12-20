import { buildHomeworkText } from '@data/homework.data';
import type { CourseLearnPage } from './CourseLearnPage';

export class CourseLearnPageSteps {
  constructor(private readonly courseLearnPage: CourseLearnPage) {}

  async openNotesAndMarkAsRead(): Promise<void> {
    await this.courseLearnPage.goToNotesTab();
    await this.courseLearnPage.markNotesAsRead();
  }

  async openVideoAndWatchVideo(): Promise<void> {
    await this.courseLearnPage.goToVideoTab();
    await this.courseLearnPage.openVideo();
  }

  async openHomeworkTabAndSubmit(
    homework = buildHomeworkText().content,
  ): Promise<{ id: string; homework: string }> {
    await this.courseLearnPage.goToHomeworkTab();
    await this.courseLearnPage.provideHomework(homework);
    const id = await this.courseLearnPage.submitHomework();
    return { id, homework };
  }

  async completeChapterWithQuiz(
    answers: number[],
    homework?: string,
  ): Promise<{ id: string; homework: string }> {
    await this.openNotesAndMarkAsRead();
    await this.openVideoAndWatchVideo();
    const submittedHomework = await this.openHomeworkTabAndSubmit(homework);
    await this.courseLearnPage.completeQuiz(answers);
    return submittedHomework;
  }
}
