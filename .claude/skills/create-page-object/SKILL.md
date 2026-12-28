---
name: create-page-object
description: Create or extend a page object or a UI component in app/ui/. Use when a test needs a page object that does not exist, a new page method or locator, a reusable UI block (header, card, list item), or a wait for a background request after a click. Follows docs/framework/architecture.md. Does not run tests, commit or push.
---

The structure is in `docs/framework/architecture.md` (Page objects, Components). The constraints are in `.claude/rules/app-code.md`. This skill is the procedure and the templates.

## Steps

1. **Check what exists.** Look in `app/ui/pages/`, `app/ui/components/` and `app/ui/routes.ts`. Reuse a page object or method before adding one. Add to the page object that owns the screen, never to `BasePage` (it holds only what every page shares).
2. **Decide: page or component.** A block that appears on two or more pages, or repeats on one page, is a component. Anything else stays in its page's Locators class. Criteria are in `architecture.md` → Components.
3. **Look at the real page** for every locator you are not sure about, with the `playwright-cli` skill or the Playwright MCP. The app has `data-testid` attributes: prefer `getByTestId`, then role, label and text. Never invent a locator.
4. **Create the files** from `references/templates.md`:
   - page: a folder `app/ui/pages/<Name>Page/` with `<Name>Page.ts` and `<Name>PageLocators.ts`, plus `<Name>PageSteps.ts` when flows combine several actions
   - component: a folder `app/ui/components/<Name>Component/` with the class and its Locators
   - copy the closest existing folder and keep its naming
5. **Add the route** to `app/ui/routes.ts` when the page has its own URL.
6. **Register the fixture** for a new page object in `app/fixtures/pages.ts`. Use the `write-fixtures` skill. A page object is not finished until this is done. Components are not registered.
7. **Check statically:** `npm run format`, `npm run lint`, `npx tsc --noEmit`.
8. **Stop.** Do not run the test, commit or push.
9. **Report:** the files you created or changed, which locators you verified on the real page, and which you could not.

## Waiting for a request

When a click starts a request the test depends on, use the pattern in `references/network-wait.md`. The action method owns the wait.

## Rules in one line each

The full list is in `.claude/rules/app-code.md`. The ones that decide the design: no assertions in a page object, a component builds locators from its `root`, and a page returns repeating components from a method.
