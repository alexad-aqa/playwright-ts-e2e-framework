# Templates

Copy the closest existing folder and adapt it. These are the shapes in use today.

## Page

`app/ui/pages/<Name>Page/<Name>Page.ts`: single actions, and the `locators` and `steps` properties.

```ts
import type { Page } from '@playwright/test';
import { BasePage } from '../BasePage';
import { LoginPageLocators } from './LoginPageLocators';
import { LoginPageSteps } from './LoginPageSteps';
import { ROUTES } from '@ui/routes';

export class LoginPage extends BasePage {
  readonly locators: LoginPageLocators;
  readonly steps: LoginPageSteps;

  constructor(page: Page) {
    super(page);
    this.locators = new LoginPageLocators(page.locator('body'));
    this.steps = new LoginPageSteps(this);
  }

  async open(): Promise<void> {
    await this.page.goto(ROUTES.auth.signIn);
  }

  async submit(): Promise<void> {
    await this.locators.loginButton.click();
  }
}
```

A page without flows has no `steps`, and its Locators class may be empty until a test needs a locator (see `CoursesPage`). A page object never asserts.

## Locators

`<Name>PageLocators.ts`: finds elements and holds the UI texts. Fields are `readonly` and built from `this.root`. Values that depend on data are methods.

```ts
import { BaseLocators } from '../BaseLocators';

const TEXT = {
  errorAlert: {
    invalidCredentials: 'Неправильний email або пароль',
  },
};

export class LoginPageLocators extends BaseLocators {
  readonly loginEmailInput = this.root.getByTestId('sign-in-email');
  readonly errorAlert = this.root.getByTestId('form-error');

  errorMessage(error: keyof typeof TEXT.errorAlert) {
    return this.errorAlert.filter({ hasText: TEXT.errorAlert[error] });
  }
}
```

## Steps

`<Name>PageSteps.ts`: a flow that combines the page's own actions.

```ts
import type { LoginPage } from './LoginPage';

export class LoginPageSteps {
  constructor(private readonly loginPage: LoginPage) {}

  async submitLoginForm(email: string, password: string): Promise<void> {
    await this.loginPage.fillEmail(email);
    await this.loginPage.fillPassword(password);
    await this.loginPage.submit();
  }
}
```

A step that creates something the test needs later returns it (`CourseLearnPageSteps.openHomeworkTabAndSubmit` returns `{ id, homework }`).

## Component that is always there (singleton)

The page creates it once with its root and exposes it as a `readonly` field. `BasePage` does this for the header:

```ts
this.header = new HeaderComponent(page.getByTestId('nav-main'));
```

```ts
import { BaseComponent } from '../BaseComponent';
import { HeaderComponentLocators } from './HeaderComponentLocators';

export class HeaderComponent extends BaseComponent {
  readonly locators = new HeaderComponentLocators(this.root);

  async signOut(): Promise<void> {
    await this.locators.signOutButton.click();
  }
}
```

## Component that repeats

The component takes the root of one instance, and the page returns it from a method, because which instance depends on data:

```ts
// in DashboardPage
courseCard(title: string): CourseCardComponent {
  return new CourseCardComponent(this.locators.courseCardByTitle(title));
}
```

```ts
export class CourseCardComponent extends BaseComponent {
  readonly locators = new CourseCardLocators(this.root);
}
```

Every locator of a component is built from `this.root`, so the same class works for each card.

## Component Locators

Same as a page's Locators class, with the base imported through the alias. Name the class `<Name>ComponentLocators` in `<Name>ComponentLocators.ts`:

```ts
import { BaseLocators } from '@ui/pages/BaseLocators';

export class HeaderComponentLocators extends BaseLocators {
  readonly signOutButton = this.root.getByTestId('nav-sign-out');
}
```

A locator that depends on data is a method that returns a `Locator` (`courseCardByTitle(title)` in `DashboardPageLocators`).

## Route

In `app/ui/routes.ts`:

```ts
courses: {
  list: '/courses',
  byId: (courseId: string) => `/courses/${courseId}`,
},
```

## Fixture

Register a new page object in `app/fixtures/pages.ts`. See the `write-fixtures` skill.
