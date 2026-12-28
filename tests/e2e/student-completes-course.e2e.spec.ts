import { test, expect } from '@fixtures/index';

test.describe("TC-001: Student's Course Completion", () => {
  test(
    'Admin publishes Course → Student completes Course → Admin approves HW → Course is 100% complete',
    {
      tag: ['@e2e', '@regression', '@smoke'],
      annotation: { type: 'testcase', description: 'TC-001' },
    },
    async ({
      courseProgramPage,
      courseLearnPage,
      dashboardPage,
      createCourse,
      publishChapterWithQuiz,
      reviewHomework,
    }) => {
      //       test('admin opens the course', async ({ pageAs, createCourse }) => {
      //   const adminPage = await pageAs('admin');
      //   const programPage = new CourseProgramPage(adminPage);
      //   await programPage.openCourseProgram(course.id);
      // });
      const { course, firstChapter } =
        await test.step('Admin publishes Course with 1 Chapter with Notes|Video|HW|Quiz (API)', async () => {
          const course = await createCourse({ published: true });
          const firstChapter = await publishChapterWithQuiz(course.id);
          return { course, firstChapter };
        });

      await test.step('Student enrolls and opens the Course Learn Page', async () => {
        await courseProgramPage.openCourseProgram(course.id);
        await courseProgramPage.enrollInCourse();

        await expect(courseProgramPage.locators.enrollInCourseButton).toBeHidden();
        await expect(courseProgramPage.locators.proceedToLearningButton).toBeVisible();

        await courseProgramPage.proceedToLearning(course.id, firstChapter.id);
      });

      const { secondChapter } =
        await test.step('Admin publishes 2nd Chapter with Notes|Video|HW|Quiz (API)', async () => {
          const secondChapter = await publishChapterWithQuiz(course.id);
          return { secondChapter };
        });

      await test.step('Student reloads and sees 2nd Chapter on Course Learn Page', async () => {
        await courseLearnPage.reloadPage();

        await expect(courseLearnPage.locators.chapterNavigationList).toHaveCount(2);
        await expect(courseLearnPage.locators.chapterByTitle(secondChapter.title)).toHaveText(
          `2. ${secondChapter.title}`,
        );
      });

      const firstChapterHomework = await test.step('Student completes 1st Chapter', async () => {
        const { id: homeworkId } = await courseLearnPage.steps.completeChapterWithQuiz(
          firstChapter.quizzes.map((quiz) => quiz.correctAnswer),
        );

        return { id: homeworkId };
      });

      const secondChapterHomework = await test.step('Student completes 2nd Chapter', async () => {
        await courseLearnPage.proceedToNextChapter();
        await expect(courseLearnPage.locators.chapterTitle).toContainText(secondChapter.title);
        const { id: homeworkId } = await courseLearnPage.steps.completeChapterWithQuiz(
          secondChapter.quizzes.map((quiz) => quiz.correctAnswer),
        );

        return { id: homeworkId };
      });

      await test.step('Course is In Progress before Homework review', async () => {
        await dashboardPage.openDashboard();
        const courseCard = dashboardPage.courseCard(course.title);
        await expect(courseCard.locators.status('inProgress')).toBeVisible();
        await expect(courseCard.locators.chaptersProgress(0, 2)).toBeVisible();
        await expect(courseCard.locators.progressPercentage(0)).toBeVisible();
      });

      await test.step("Admin reviews & approves Student's Homeworks (API)", async () => {
        await reviewHomework(course.id, firstChapterHomework.id, { status: 'ACCEPTED' });
        await reviewHomework(course.id, secondChapterHomework.id, { status: 'ACCEPTED' });
      });

      await test.step('Both Homeworks are marked as Accepted', async () => {
        await courseLearnPage.openLearnPage(course.id, firstChapter.id);
        for (const chapter of [firstChapter, secondChapter]) {
          await courseLearnPage.openChapter(chapter.title);
          await courseLearnPage.goToHomeworkTab();
          await expect(courseLearnPage.locators.homeworkAcceptedBadge).toBeVisible();
          await expect(courseLearnPage.locators.homeworkReviewStatus('accepted')).toBeVisible();
        }
      });

      await test.step("Student's Course is marked as 100% complete on Dashboard", async () => {
        await dashboardPage.openDashboard();
        const courseCard = dashboardPage.courseCard(course.title);
        await expect(courseCard.locators.status('completed')).toBeVisible();

        await expect(courseCard.locators.chaptersProgress(2, 2)).toBeVisible();
        await expect(courseCard.locators.progressPercentage(100)).toBeVisible();
      });
    },
  );
});
