---
name: review-changes
description: Review test changes (specs, page objects, fixtures, helpers, test-case files) against the case file, the framework rules and the PR checklist. Use before a pull request or when asked to review tests. Read-only: it reports findings and never edits.
---

Follow `CLAUDE.md` for the rules. This skill is the review method. It does not repeat the rules: it says where to check them.

## Steps

1. **Collect the change.** The scope is the branch against `main` plus uncommitted work, or the case ID or files the user names.
   - `git status --short` lists every changed and **untracked** file. `git diff main` does not show untracked files, so read those directly.
   - Note files that do not belong in the change (generated output, stray files, secrets).
2. **Match each case to its test.** For every `TC-###` in the change, open the case file in `docs/testing/test-cases/`.
   - Every step must have a `test.step`, and every expected result an assertion. Flag a missing, weakened or extra assertion.
   - The case file's **Spec** row must be the real spec path. **Status** and **Automated** must agree with each other.
3. **Check the case ID link.** The `describe` title starts with `TC-###:`. Every test carries `annotation: { type: 'testcase', description: 'TC-###' }`. The tags include a type and a suite. Titles are unique.
4. **Check the rules.** Use the spec rules in `CLAUDE.md` and `docs/framework/writing-tests.md`, and the path rules in `.claude/rules/`. Run the mechanical search from `references/mechanical-checks.md` first, then read the code for what a search cannot see.
5. **Check independence and data.** Unique data from the builders in `app/data/`, cleanup that also runs when an assertion fails, nothing shared between tests, safe to run in parallel. Shared accounts (the default student and the admin) are never changed.
6. **Check locators and timing.** User-facing locators, none matching several elements, web-first assertions, no fixed sleeps, no reliance on test order.
7. **Check the support code.** For changes in `app/`: it follows the layers in `docs/framework/architecture.md`, lives in the page object or helper where it belongs, and does not break other users of the same class.
8. **Go through the PR template** `.github/pull_request_template.md`, item by item.
9. **Run the static checks:** `npm run lint`, `npm run format:check` and `npx tsc --noEmit`. Report the results. Separate problems the change caused from problems that were already there.
10. **Check the commit.** Say what `lint-staged` will rewrite when the files are staged, and any rename or file that is not meant to be committed.
11. **Report** in the format below.

## Rules

- Read-only. Never edit a file, run the test suite, commit or push. `/run-test` runs tests.
- Do not read `.env.*` or `playwright/.auth/`.
- If the same session wrote the change, say that the review is not independent.
- Give severities with `references/severity.md`. Do not inflate a style issue into a blocker.
- Say what you could not check, for example CI, the `stg` environment, or a test you did not run.

## Report format

```
Verdict: approve | approve with comments | changes requested

Findings (most severe first)
1. [blocker | major | minor] file:line — the problem
   Fix: what to change

Checked:     what you verified, one line each
Not checked: what you could not verify, and why
```

No praise and no restating the diff. If there are no findings, say so and still list what you checked.
