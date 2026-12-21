# Architecture

Playwright and TypeScript tests for `dojo.lms.lite`. The app repo sits next to this one.

## Folders

| Path                 | Contents                                                           |
| -------------------- | ------------------------------------------------------------------ |
| `tests/`             | Specs by type (`ui`, `api`, `e2e`, `db`) and `auth.setup.ts`       |
| `app/fixtures/`      | Playwright fixtures                                                |
| `app/ui/pages/`      | Page objects                                                       |
| `app/ui/components/` | Parts shared between pages: header, course card                    |
| `app/ui/routes.ts`   | UI paths                                                           |
| `app/api/`           | API controllers, endpoints, error messages                         |
| `app/helpers/`       | API actions with status checks, used by fixtures, setup and tests  |
| `app/data/`          | Data builders, DDT cases, default users                            |
| `app/db/`            | Read-only SQLite client and queries                                |
| `app/config/`        | Environment variable access                                        |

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

| File                  | Role                                              | Example                         |
| --------------------- | ------------------------------------------------- | ------------------------------- |
| `LoginPageLocators.ts` | Finds elements and holds UI texts, with no actions | `loginEmailInput`, `TEXT.errorAlert` |
| `LoginPage.ts`        | Single actions and `open()`                       | `fillEmail`, `submit`           |
| `LoginPageSteps.ts`   | Flows that combine actions                        | `submitLoginForm`               |

A spec gets the page object through a fixture (`loginPage`). It calls `steps` for flows and `locators` for checks.

Rules:

- Page objects don't contain assertions. Checks stay in the spec or in `verify` functions.
- Shared parts like the header are components built on `BaseComponent`, not copied into each page. A component is scoped to a root locator.

## API layer

A controller sends one request and returns the raw response, so a test can check any status. A helper calls a controller, expects success and returns the data.

Setup must fail at once if a request fails, but negative tests must be able to see any status. One layer cannot do both, so there are two:

| Layer                                | Behaviour                                                       | Used for                                                                   |
| ------------------------------------ | --------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Controller (`UserController.signUp`) | Sends one request and returns the raw response. Checks nothing. | Tests that check the response, such as the sign-up DDT                     |
| Helper (`signUpStudent`)             | Calls the controller, expects success and returns the data.     | Fixtures and setup, such as `newStudentSignUp` and `tests/auth.setup.ts`   |

## Authentication

The `setup` project runs `tests/auth.setup.ts` before the `chromium` project. It logs in the admin and the default student through the API and saves their sessions to `playwright/.auth/` (in .gitignore).

| Fixture                              | Session                                          |
| ------------------------------------ | ------------------------------------------------ |
| `adminLogin`, `defaultStudentLogin`  | API context from the saved session               |
| `newStudentSignUp`                   | A new student, deleted after the test            |
| `newStudentLogin`                    | API context logged in as that student            |
| `pageAs(user)`                       | Browser page for a role or for given credentials |
| `studentPage`                        | Browser page of a new student                    |

The `courseProgramPage`, `courseLearnPage` and `dashboardPage` fixtures use `studentPage`. `loginPage` and `signUpPage` use a logged-out `page`.

## Database

`userDb` opens the app database read-only, using `DATABASE_PATH`. Tests read from it to check what the app stored. Data is created and deleted through the API.

## Configuration

`playwright.config.ts` loads `.env.<ENV>`, with `local` as the default. `.env.example` lists the variables. With `ENV=webserver`, Playwright starts the app itself and, unless `DATABASE_PATH` is set, uses a fresh database in `.tmp/test.sqlite`.
