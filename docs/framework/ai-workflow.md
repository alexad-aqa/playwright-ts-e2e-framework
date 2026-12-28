# AI workflow

How new requirements become test cases and automated tests. The AI does the drafting. A human approves at every gate.

```
Stage 1: requirement → test cases
  requirement (human)
    → /plan-tests        test-planner drafts cases (design-test-case skill, Status: Draft)
                         and suggests Severity, Priority and Automatable for each
    → human review       check the cases and the suggestions, edit the files in docs/testing/test-cases/
    → /publish-tests     shows the final list: to publish / left as Draft; changes nothing yet
    → human confirms     yes → Status: Approved, coverage matrix updated
    → TMS import         only the approved cases; later (no TMS yet, the markdown files are the source)
    → human review in the TMS

Stage 2: test case → merged test
  approved case (human selects it by priority; Automatable: No stays manual)
    → /automate-test     test-automator writes spec, data, page objects (write-autotest skill)
    → test-reviewer      mandatory, runs inside /automate-test (read-only); one fix round if changes are requested
    → human review       read the diff and the review verdict
    → /run-test          runs the test, Status: Automated; a failure goes to triage-failure
    → commit + push      human
    → pull request       human, with the review checklist
    → review             human or agent
    → merge to main      human, after CI is green and the review is approved
```

## Files

| Path                                    | What                                                 |
| --------------------------------------- | ---------------------------------------------------- |
| `CLAUDE.md`                             | Rules every agent follows, commands, the human gates |
| `.claude/agents/test-planner.md`        | Requirement → draft cases                            |
| `.claude/agents/test-automator.md`      | Approved case → automation                           |
| `.claude/agents/test-reviewer.md`       | Read-only review of the branch                       |
| `.claude/skills/design-test-case/`      | How to design cases: techniques, checklist           |
| `.claude/skills/write-autotest/`        | How to write a test: patterns for ui, api, e2e, db   |
| `.claude/skills/create-page-object/`    | How to add a page object, component, network wait    |
| `.claude/skills/create-api-controller/` | How to add an endpoint, controller, helper           |
| `.claude/skills/write-fixtures/`        | How to add a fixture with cleanup                    |
| `.claude/skills/review-changes/`        | How to review test changes: checks, severity         |
| `.claude/skills/triage-failure/`        | How to diagnose a failure: causes, bug report        |
| `.claude/skills/playwright-cli/`        | Browser control for looking at the real page         |
| `.claude/commands/*.md`                 | The five slash commands above                        |
| `.claude/settings.json`                 | Allowed commands. Commit, push and merge are denied  |
| `docs/testing/test-cases/TEMPLATE.md`   | Format of a case file                                |
| `docs/testing/test-cases/<type>/`       | The cases: `TC-###-<slug>.md`                        |

## Agents and skills

The split between commands, agents and skills, and which command uses which agent and skill, is explained in the [README](../../README.md#ai-workflow).

What each agent writes:

| Agent            | Writes                                   |
| ---------------- | ---------------------------------------- |
| `test-planner`   | Case files in `docs/testing/test-cases/` |
| `test-automator` | Specs, data, page objects                |
| `test-reviewer`  | Nothing (read-only)                      |

`create-page-object`, `create-api-controller` and `write-fixtures` are read by `test-automator` through `write-autotest` (step 3) when the framework lacks a page object, controller, helper or fixture. They stop before running tests, like the automator.

`triage-failure` is used by `/run-test` when a test fails. It only reports a cause and a proposed fix. The human applies the fix.

## Case ID link

Every case has an ID (`TC-###`). It appears in:

- the case file name and its info table,
- the `describe` title: `TC-###: <title>`,
- an annotation on each test: `annotation: { type: 'testcase', description: 'TC-###' }`.

Test results (the HTML report or a JSON report) carry the title and annotation, so a result can be matched to its case. When a TMS is chosen, store its own ID in the **TMS ID** row of the case file and map it from `TC-###`.

## Case status

The **Status** row of the case: `Draft` → `Approved` → `Automated`. Only a human moves a case to `Approved`, and only approved cases go to the TMS. Cases that are not approved stay `Draft`.

The planner suggests three more rows, and the human decides them in the review:

| Row             | Values                     | Suggested from                                 |
| --------------- | -------------------------- | ---------------------------------------------- |
| **Severity**    | `Critical / Major / Minor` | the risk's Impact: High, Medium, Low           |
| **Priority**    | `High / Medium / Low`      | the risk's Priority                            |
| **Automatable** | `Yes` or `No: <reason>`    | whether a test can check it; `No` stays manual |

The human chooses which approved cases to automate, by priority. `/automate-test` refuses a case whose Automatable is `No`.

## Not done yet

- TMS import and pushing results back. Needs a TMS and a reporter that reads the `testcase` annotation.
- A GitHub Action that reviews pull requests with Claude. It costs API usage and CI minutes, so it was left out.

## Using it

```bash
claude                                   # in this folder
/plan-tests docs/requirements/login.md   # or paste the requirement text
# review the cases, then
/publish-tests TC-005 TC-006
/automate-test TC-005
/review-tests                            # optional re-run, for example after you edit the code
/run-test TC-005
```
