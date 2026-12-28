---
paths: ['app/**']
---

# Rules for page objects, controllers, helpers and fixtures

How the layers fit together is in `docs/framework/architecture.md`.

## Page objects (`app/ui/**`)

- No assertions in page objects; checks stay in the spec or in `verify` (`CourseLearnPage` has some already: do not add more)
- Locators live in the `*Locators` class; a component builds them from its `root`, never from `page`
- Prefer `getByTestId`, then role, label and text; never invent a locator, check the real page
- App texts go in a `TEXT` constant in the Locators class
- Name methods for what the user does; no `waitForTimeout`, no `networkidle`
- Pages use components; a component never imports a page
- A new page object gets a fixture in `app/fixtures/pages.ts`

## API layer (`app/api/**`, `app/helpers/**`)

- A controller sends one request and returns the raw response; it checks nothing
- A helper calls a controller, expects success and returns the data
- Endpoints go in `app/api/endpoints.ts` and error texts in `app/api/errorMessages.ts`

## Fixtures (`app/fixtures/**`)

- One fixture per page object, named after the class with a lowercase first letter; components are not fixtures
- Clean up after `use()`, so the cleanup also runs when the test fails
- Add a new fixture file to the `mergeTests` call in `index.ts`
