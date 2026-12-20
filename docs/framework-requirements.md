# Framework requirements checklist

Checked against the code on 2026-12-20. An unchecked box means not done or only partly done.

## Setup

- [x] Dojo LMS Lite runs locally (`npm run dev`)
- [x] Перший автотест виконано (`invalid login`, app repo). _Not re-checked._
- [x] ESLint
- [x] Prettier
- [x] tsconfig
- [x] GitHub workflow

## Обовʼязково

- [x] Фікстури: `app/fixtures/` (auth, courses, enrollment, pages, db)
- [x] Налаштований `playwright.config.ts`
- [x] PageObject для сторінок і модальних вікон, мінімум 5: `CourseProgramPage`, `CourseLearnPage`, `DashboardPage`, `LoginPage`, `SignUpPage` (not used by a test yet). Components: `HeaderComponent`, `CourseCardComponent`
- [x] Цикли та `if`: loops in `completeQuiz`, fixtures and helpers; `if` in `app/config/env.ts` and `deleteStudentIfSignedUp`
- [x] DDT (параметризація), мінімум в одному тесті: `tests/ui/login.ui.spec.ts` (8 cases), `tests/api/sign-up.api.spec.ts` (6 cases)
- [x] Перевірка network request: `submitHomework()` waits for the homework `POST` and checks the response
- [x] GitHub Actions workflow is configured
- [x] TC-001 has passed on GitHub Actions

## Непогано б було зробити

- [x] Збереження сесії юзера (`storageState`): admin and default student are saved once by `tests/auth.setup.ts`
- [x] Робота з кукі: the API login cookie is shared with the browser context
- [x] Авторизація через API
- [x] Перевірка даних у базі: `tests/db/sign-up.db.spec.ts` (TC-004)
- [x] Налаштований ESLint config
- [x] Налаштовані імпорти в tsconfig
- [ ] Тестування консольних помилок
- [x] Композиція для складних сторінок: `Locators` and `Steps` classes and components

## Вимоги до тестів

- [x] Унікальні назви та `describe` блоки
- [x] `test.step`

### Високорівневий код у тестах

- [x] Ніяких locator
- [x] Ніяких `page`
- [ ] Ніяких `new`: `tests/api/sign-up.api.spec.ts` and `tests/db/sign-up.db.spec.ts` use `new UserController(request)`
- [ ] Ніяких `for()`: TC-001 has one in "Both Homeworks are marked as Accepted", kept on purpose for readability. The loops in the DDT specs only generate tests
- [x] Ніяких `if()`
- [x] Ніяких `console.log`

### expect

- [ ] `expect` всередині тесту: the DDT specs (`login.ui.spec.ts`, `sign-up.api.spec.ts`) have none, because their checks are inside `verify` in the data files
- [ ] the helpers (`loginAs`, `signUpStudent`, `deleteStudentById`) also use `expect` outside the test

## Next steps

1. Decide on one `expect` rule.
2. Add a console error check as a fixture. (maybe, not sure)
