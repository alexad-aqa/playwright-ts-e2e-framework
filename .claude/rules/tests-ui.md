---
paths: ['tests/ui/**']
---

# Rules for UI tests

- Use the page object from its fixture; call `steps` for flows and `locators` for checks
- Check with web-first matchers on locators (`toBeVisible`, `toBeHidden`, `toHaveText`, `toHaveCount`)
- Every locator matches one element, unless the test asserts a count
- App texts live in the `TEXT` constants of the Locators class, not in the spec
- Log in with fixtures (`newStudentSignUp`, `pageAs`, `adminLogin`); use the login form only when the form is what the case tests
- DDT: the cases are in `app/data/*.data.ts`, the spec loops over them, and `verify` receives the page object
