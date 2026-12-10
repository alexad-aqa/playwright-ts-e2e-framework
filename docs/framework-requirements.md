# Framework requirements checklist

Checked against the code on 2026-12-10. An unchecked box means not done or only partly done.

## Setup

- [x] Dojo LMS Lite runs locally (`npm run dev`)
- [x] Перший автотест виконано (`invalid login`, app repo). _Not re-checked._
- [x] ESLint
- [x] Prettier
- [x] tsconfig
- [x] GitHub workflow

## Обовʼязково

- [x] Фікстури: `app/fixtures/` (auth, courses, enrollment, pages)
- [x] Налаштований `playwright.config.ts`
- [ ] PageObject для сторінок і модальних вікон, мінімум 5. **3 of 5:** `CourseProgramPage`, `CourseLearnPage`, `DashboardPage`. `BasePage` is a base class and `HeaderComponent` is still empty.
- [x] Цикли та `if`: loops in `completeQuiz` and the fixtures; the only `if` is in `app/config/env.ts`
- [ ] DDT (параметризація), мінімум в одному тесті
- [x] Перевірка network request: `submitHomework()` waits for the homework `POST` and checks the response
- [x] GitHub Actions workflow is configured
- [x] TC-001 has passed on GitHub Actions

## Непогано б було зробити

- [ ] Збереження сесії юзера (`storageState`)
- [x] Робота з кукі: the API login cookie is shared with the browser context
- [x] Авторизація через API
- [x] Налаштований ESLint config
- [x] Налаштовані імпорти в tsconfig
- [ ] Тестування консольних помилок
- [x] Композиція для складних сторінок: `Locators` and `Steps` classes

## Вимоги до тестів

- [x] Унікальні назви та `describe` блоки
- [x] `test.step`

### Високорівневий код у тестах

- [x] Ніяких locator
- [x] Ніяких `page`
- [x] Ніяких `new`
- [ ] Ніяких `for()`: TC-001 has one in "Both Homeworks are marked as Accepted", kept on purpose for readability
- [x] Ніяких `if()`
- [x] Ніяких `console.log`

### expect

- [x] `expect` всередині тесту, with public locators
- [ ] One consistent rule: `completeQuiz` and `submitHomework` also use `expect` inside the page object

## Next steps

1. Add `SignInPage` and a data-driven invalid login test (DDT).
2. Add one more page object (for example the course catalogue) to reach 5.
3. Add a console error check as a fixture. (maybe, not sure)
4. Save the login session with `storageState`. It also avoids the app's login limit.
