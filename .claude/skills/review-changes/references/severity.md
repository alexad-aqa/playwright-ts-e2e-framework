# Severity

Pick the lowest level that is true. The verdict follows the findings.

| Verdict                 | When                                   |
| ----------------------- | -------------------------------------- |
| `changes requested`     | There is at least one blocker or major |
| `approve with comments` | Only minor findings                    |
| `approve`               | No findings                            |

## Blocker

The change must not be merged as it is.

- An expected result from the case file has no assertion, or the assertion is weaker than the case.
- The test can pass when the app is wrong.
- A secret, token or password is in the code, or a `.env` file is staged.
- A shared account (default student, admin) is changed or logged out.
- `test.only` is left in, or the test is skipped without a reason.
- Lint or type-check errors (not warnings).

## Major

Fix before merge, unless the author gives a reason.

- No `TC-###` annotation, or the `describe` title does not start with `TC-###:`.
- Locators or `page` in a spec, or `new` where a fixture exists.
- A fixed sleep (`waitForTimeout`) or an assertion that does not retry.
- Data that is not unique, or cleanup that does not run when an assertion fails.
- A test that depends on another test or on order.
- The case file does not match the spec (wrong **Spec** path, **Status** that disagrees with **Automated**).
- A change to shared code (`BasePage`, a helper, a fixture) that can break other tests, with no run to show it does not.

## Minor

Worth saying, fine to merge.

- Import order, naming, a comment that is out of date.
- A page object method in a more general place than needed.
- A missing optional tag.
- A lint warning that was already there.

## Not a finding

- Style that prettier fixes on commit.
- A preference that the framework rules do not state. Mention it once as a question, not as a defect.
