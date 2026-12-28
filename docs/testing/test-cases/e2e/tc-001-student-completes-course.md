# TC-001: Admin publishes Course → Student completes Course → Admin reviews HW → Course is 100% complete

> This test follows a student through a whole course. The administrator publishes a course, the student signs up for it and works through both chapters, the administrator approves the homework, and the student sees the course as 100% complete.

|                 |                                                  |
| --------------- | ------------------------------------------------ |
| **ID**          | TC-001                                           |
| **Type**        | End-to-end (a full user journey)                 |
| **Priority**    | High                                             |
| **Severity**    | -                                                |
| **Automatable** | Yes                                              |
| **Who**         | Administrator and Student                        |
| **Automated**   | Yes, all steps                                   |
| **Spec**        | `tests/e2e/student-completes-course.e2e.spec.ts` |

## Before the test

- There is an administrator account.
- No course or student needs to exist. The test creates new ones every time.

## Steps

### Part 1: The course is published

**1. Administrator publishes a course with its first chapter**

- **What happens:** A new course is published with one chapter. The chapter has reading notes, a video, a homework task and a one-question quiz.
- **Expected result:** The course and the chapter are published successfully.

### Part 2: The student joins

**2. Student signs up for the course and starts learning**

- **What happens:** The student opens the course page, clicks «Записатися на курс» (Enroll), then «Перейти до навчання» (Start learning).
- **Expected result:**
  - The Enroll button disappears.
  - The Start learning link appears.
  - The first chapter opens.

### Part 3: A new chapter is added

**3. Administrator publishes a second chapter**

- **What happens:** While the student is already learning, a second chapter with the same kind of content is published.
- **Expected result:** The chapter is published successfully.

**4. Student sees the new chapter**

- **What happens:** The student refreshes the page.
- **Expected result:** The chapter list shows two chapters, and the new one is number 2 with the correct title.

### Part 4: The student completes the chapters

**5. Student completes the first chapter**

- **What happens:** The student marks the notes as read, opens the video, sends the homework and answers the quiz correctly. Then the student moves to the next chapter.
- **Expected result:**
  - The homework is sent successfully.
  - The quiz is marked as passed.
  - The second chapter opens.

**6. Student completes the second chapter**

- **What happens:** The student does the same in the second chapter, then opens «Моє навчання» (My learning).
- **Expected result:**
  - The homework is sent successfully.
  - The quiz is marked as passed.
  - Because the homework is not approved yet, the course still shows:
    - the status «У процесі» (In progress)
    - 0 of 2 chapters completed
    - 0% progress

### Part 5: Homework review and course completion

**7. Administrator approves both homework submissions**

- **What happens:** The administrator accepts the homework for each chapter.
- **Expected result:** Both approvals are saved successfully.

**8. Student sees that the homework was accepted**

- **What happens:** The student opens the homework section of each chapter.
- **Expected result:** In both chapters:
  - The status says «Зараховано» (Accepted).
  - The message «✓ Домашнє завдання зараховано» (Homework accepted) is shown.

**9. Student sees the course as complete**

- **What happens:** The student opens «Моє навчання» (My learning).
- **Expected result:** For this course:
  - The status is «Завершено» (Completed).
  - 2 of 2 chapters are completed.
  - Progress is 100%.

## After the test

- The course created by the test is deleted automatically.

## Notes

Technical details for developers and testers.

- **Tags:** `@e2e` `@regression` `@smoke`.
- **Run:** `npx playwright test student-completes-course`.
- **Roles:** the administrator works through the API only (steps 1, 3 and 7). The student is signed up for each run and works in the browser (the `studentPage` fixture).
- **Accounts:** admin credentials come from `ADMIN_EMAIL` and `ADMIN_PASSWORD`. The new student is deleted after the test.
- **Fixtures:** `createCourse`, `publishChapterWithQuiz`, `reviewHomework`.
- **Page objects:** `CourseProgramPage`, `CourseLearnPage` (with `CourseLearnPageSteps`) and `DashboardPage`, provided as fixtures that share one student page.
- **Test data:** generated with faker on each run, except the video URL and which quiz option is correct (the first), which are fixed.
- **Chapter setup (`publishChapterWithQuiz`):** a chapter is created unpublished, then updated with notes, video and homework and published. The update replaces the whole chapter, so the title is sent again. A chapter accepts homework only if its homework text is set.
- **Homework ids:** the test reads each id from the response to the homework submission and uses it to approve that homework (`PATCH /api/courses/:courseId/reviews/:id`).
- **Not checked yet:** the "notes read" message and that the video actually opens.
- **Clean-up:** the `createCourse` fixture deletes the course after the test.
