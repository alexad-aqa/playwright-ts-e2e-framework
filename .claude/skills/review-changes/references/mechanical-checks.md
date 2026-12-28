# Mechanical checks

Run these on the changed specs first. A search finds the cheap problems, so your reading time goes to the logic. Replace `<files>` with the changed spec files. The `test-reviewer` agent's Bash is limited to git, `npm run` and `tsc`, so search with the Grep tool and these patterns instead of running `grep`.

```bash
# Banned in specs
grep -nE "console\.log|waitForTimeout|\.only\(|test\.skip|debugger|page\.pause" <files>

# page or locators in a spec (page objects only)
grep -nE "\bpage\.|\.locator\(|getBy[A-Z]" <files>

# new instead of a fixture, and if statements
grep -nE "\bnew [A-Z]|\bif \(" <files>

# every test has the case annotation and tags
grep -nE "annotation|tag:" <files>
grep -nE "test\.describe\(" <files>      # titles start with TC-###:

# imports come from the fixtures and the aliases
grep -nE "from '@playwright/test'|from '\.\./" <files>
```

How to read the hits:

- `page.` or `getBy` in a spec is a finding. In `app/ui/pages/` it is expected.
- `new` for a page object is a finding. `new` for a controller (`UserController`) is an open decision (`docs/framework-requirements.md`): do not report it as a finding.
- `if` and `for` in specs: `if` is a finding. A loop that only generates tests (DDT) or one that keeps a step readable (as in TC-001) is allowed.
- `from '@playwright/test'` in a spec instead of `@fixtures/index` is a finding. In `app/` and data files it is normal.

Other checks, one command each:

```bash
npx playwright test --list --grep "TC-###"   # the test exists, and the title is unique
git status --short                           # untracked and unintended files
npm run lint && npm run format:check && npx tsc --noEmit
```

`npm run format:check` may already fail on files this change did not touch. Report those separately.
