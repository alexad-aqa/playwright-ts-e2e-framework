# Architecture

Playwright and TypeScript tests for `dojo.lms.lite`. The app repo sits next to this one.

## Folders

| Path                 | Contents                                                          |
| -------------------- | ----------------------------------------------------------------- |
| `tests/`             | Specs by type (`ui`, `api`, `e2e`, `db`) and `auth.setup.ts`      |
| `app/fixtures/`      | Playwright fixtures                                               |
| `app/ui/pages/`      | Page objects                                                      |
| `app/ui/components/` | Parts shared between pages: header, course card                   |
| `app/ui/routes.ts`   | UI paths                                                          |
| `app/api/`           | API controllers, endpoints, error messages                        |
| `app/helpers/`       | API actions with status checks, used by fixtures, setup and tests |
| `app/data/`          | Data builders, DDT cases, default users                           |
| `app/db/`            | Read-only SQLite client and queries                               |
| `app/config/`        | Environment variable access                                       |

Each folder in `app/` has an import alias in `tsconfig.json`: `@api`, `@config`, `@data`, `@fixtures`, `@ui`, `@helpers`, `@db`.

## Layers

```
tests
  └─ fixtures
       ├─ page objects ── components
       ├─ helpers ── API controllers ── app API
       └─ DB queries ── SQLite file
```

Specs import `test` from `@fixtures/index`, which merges the `auth`, `courses`, `enrollment`, `pages` and `db` fixtures. A spec can also call a helper or a controller directly, as the sign-up specs do.

## Page objects

A page object is a class that wraps one page, so selectors and UI details live in one place. When the UI changes, you fix one file, not every test.

A page object extends `BasePage`, which provides `header` and `reloadPage()`. It is split by role. Files for one page, using `LoginPage/`:

| File                   | Role                                               | Example                              |
| ---------------------- | -------------------------------------------------- | ------------------------------------ |
| `LoginPageLocators.ts` | Finds elements and holds UI texts, with no actions | `loginEmailInput`, `TEXT.errorAlert` |
| `LoginPage.ts`         | Single actions and `open()`                        | `fillEmail`, `submit`                |
| `LoginPageSteps.ts`    | Flows that combine actions                         | `submitLoginForm`                    |

A spec gets the page object through a fixture (`loginPage`). It calls `steps` for flows and `locators` for checks.

Rules:

- Page objects don't contain assertions. Checks stay in the spec or in `verify` functions.
- Shared parts like the header are components built on `BaseComponent`, not copied into each page. A component is scoped to a root locator.

### Components

A component is a part of the UI that is shared or repeated: the header (`HeaderComponent`) and the course card (`CourseCardComponent`). Each block is described once.

Make a component when the block:

- appears on two or more pages (the header), or
- repeats on one page (the course cards on the dashboard).

A locator that exists on one page only, and does not repeat, stays in that page's `Locators` class. Do not create a component for a single-use element.

How components fit into pages:

- A component builds all its locators from its `root`, never from `page`, so one class works for every instance.
- A block that is always there is created once by the page and exposed as a `readonly` field. `BasePage` does this for `header`.
- A block that repeats depends on data, so the page returns it from a method: `dashboardPage.courseCard(title)` returns a `CourseCardComponent` rooted on that card.
- Components are not fixtures. A spec reaches them through the page.
- Do not add a page method that only forwards to a component method. Add a page method when it combines steps.
- Dependencies go one way: pages use components, and components may use other components. A component never imports a page.

## API layer

A controller sends one request and returns the raw response, so a test can check any status. A helper calls a controller, expects success and returns the data.

Setup must fail at once if a request fails, but negative tests must be able to see any status. One layer cannot do both, so there are two:

| Layer                                | Behaviour                                                       | Used for                                                                                              |
| ------------------------------------ | --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Controller (`UserController.signUp`) | Sends one request and returns the raw response. Checks nothing. | Tests that check the response, such as the sign-up DDT                                                |
| Helper (`signUpStudent`)             | Calls the controller, expects success and returns the data.     | Fixtures, setup and tests that only need the data, such as `newStudentSignUp` and the sign-up DB test |

## Fixtures

Fixtures live in `app/fixtures/`, one file per concern: `auth`, `courses`, `enrollment`, `pages` and `db`. `index.ts` merges them with `mergeTests`, and specs import `test` and `expect` from `@fixtures/index`. A new fixture file is added to that `mergeTests` call.

- Each page object has one fixture in `pages.ts`, named after the class with a lowercase first letter (`LoginPage` becomes `loginPage`). A new page object is not finished until its fixture exists.
- Components are not fixtures.
- A fixture that creates data removes it after `use()`, so the cleanup also runs when the test fails (`createCourse`, `newStudentSignUp`).

## Authentication

The `setup` project runs `tests/auth.setup.ts` before the `chromium` project. It logs in the admin and the default student through the API and saves their sessions to `playwright/.auth/` (in .gitignore).

| Fixture                             | Session                                          |
| ----------------------------------- | ------------------------------------------------ |
| `adminLogin`, `defaultStudentLogin` | API context from the saved session               |
| `newStudentSignUp`                  | A new student, deleted after the test            |
| `newStudentLogin`                   | API context logged in as that student            |
| `pageAs(user)`                      | Browser page for a role or for given credentials |
| `studentPage`                       | Browser page of a new student                    |

The `courseProgramPage`, `courseLearnPage` and `dashboardPage` fixtures use `studentPage`. `loginPage` and `signUpPage` use a logged-out `page`.

## Database

`userDb` opens the app database read-only, using `DATABASE_PATH`. Tests read from it to check what the app stored. Data is created and deleted through the API.

## Configuration

`playwright.config.ts` loads `.env.<ENV>`, with `local` as the default. `.env.example` lists the variables. With `ENV=webserver`, Playwright starts the app itself and, unless `DATABASE_PATH` is set, uses a fresh database in `.tmp/test.sqlite`.

## Known limits of the test environment

Things in the app and the setup that can look like a test failure but are not.

- **Shared accounts.** The admin and the default student are logged in once by `auth.setup.ts` and shared by all tests. A test must not sign them out or change them. A test that ends a session or changes a user uses a new student (`newStudentSignUp`).
- **"Server busy" (429).** The app hashes only two passwords at a time. Many sign-ups or logins at once can get `429` with «Сервер зайнятий. Повторіть за кілька секунд». The framework does not retry this today. If it shows up in a fixture, run with fewer workers.
- **Attempt limit (429).** More than 20 login attempts in 15 minutes gets «Забагато спроб. Повторіть через 15 хвилин».
- **Origin check.** Non-GET API requests must carry an `Origin` header that matches the app. The controllers send it.
