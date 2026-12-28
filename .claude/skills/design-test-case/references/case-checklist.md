# Case checklist

Check every case before handing it over. Fix what fails.

## Content

- [ ] The title says what is checked and for whom, in plain language.
- [ ] The case checks one rule or one flow. A case that needs "and" twice in its title should be split.
- [ ] The level (`ui`, `api`, `e2e`, `db`) is the cheapest one that proves the rule.
- [ ] **Requirement** says where the case comes from. **Risk** names an R# from `docs/testing/risk-analysis.md`, or `-`.
- [ ] **Severity** and **Priority** are filled. They follow the risk's Impact and Priority, or Notes give the reason why not.
- [ ] **Automatable** is `Yes`, or `No:` with the reason a test cannot check it.
- [ ] The case does not repeat an existing one. Neighbours were checked in `docs/testing/test-cases/`.

## Steps and expected results

- [ ] Every step has an action ("What happens") and a result ("Expected result").
- [ ] Every expected result can be checked by a test: an exact text, a status code, a stored value, or something visible or hidden. Wording like "works correctly" or "is shown properly" is not enough.
- [ ] Texts the user sees are quoted exactly, in the language of the app, for example «Вийти».
- [ ] The role is clear in every step: logged out, student or admin.

## Data and cleanup

- [ ] **Before the test** says what must exist and how it is created (API, fixture, data builder).
- [ ] The case does not change shared accounts. Anything that ends a session or changes a user uses a new student.
- [ ] **After the test** says what is removed.
- [ ] Values that must be unique come from the data builders in `app/data/`.

## Honesty

- [ ] Open questions and assumptions are written in Notes. Nothing is invented.
- [ ] Out-of-scope items that a reader might expect are named in Notes.
- [ ] **Status** is `Draft` and **Automated** is `No`.

## Weak and strong wording

| Weak                             | Strong                                                                            |
| -------------------------------- | --------------------------------------------------------------------------------- |
| The user logs out successfully   | The browser goes to `/sign-in` and the header shows «Увійти»                      |
| An error is shown                | Status 400 and the error «Пароль — щонайменше 8 символів»                         |
| The data is saved                | The email is stored in lowercase and the role is `STUDENT`                        |
| The student cannot open the page | The student is redirected to the login page, or gets 403 for the same API request |
