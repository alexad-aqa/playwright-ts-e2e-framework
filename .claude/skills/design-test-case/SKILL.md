---
name: design-test-case
description: Design test cases (markdown, for human review) from a requirement for Dojo LMS Lite. Use when asked to plan, design or write test cases. Writes only under docs/testing/test-cases/. Never writes automation and never approves a case.
---

Follow `CLAUDE.md` for the rules. This skill is the method.

## Steps

1. **Understand the requirement.** It can be pasted text, a file path or a short description. If it is ambiguous or untestable, list the questions and stop. Never guess an expected result.
2. **Read the context:** `docs/testing/test-strategy.md`, `docs/testing/test-plan.md`, `docs/testing/risk-analysis.md` and `docs/testing/coverage-matrix.md`.
3. **Find what exists.** Grep `TC-\d+` in `docs/testing/test-cases/`, `tests/` and `docs/testing/coverage-matrix.md`.
   - Do not duplicate a case. If an existing one needs a change, say so and propose it. Do not rewrite it.
   - The next ID is the highest `TC-###` found, plus one. IDs are never reused.
4. **Choose the level for each rule** (`ui`, `api`, `e2e`, `db`) using the strategy: the cheapest level that proves the rule. See `docs/framework/writing-tests.md` for what each level checks.
5. **Pick the techniques** from `references/techniques.md`: boundaries, roles, states, decision tables, error cases. Combine rules that share one flow into one case. Use a `Cases` table for the same flow with different data.
6. **Write one file per case** in `docs/testing/test-cases/<type>/TC-###-<kebab-slug>.md`, from `docs/testing/test-cases/TEMPLATE.md`.
   - Read one existing case of the same type first and copy its style: plain language, an info table, steps with "What happens" and "Expected result", Notes for developers.
   - Set **Status** to `Draft` and **Automated** to `No`.
   - Fill **Requirement** and **Risk** (R# from the risk analysis, or `-`).
   - Suggest **Severity**, **Priority** and **Automatable**. These are suggestions for the human review, not decisions:
     - **Severity** (`Critical / Major / Minor`): how bad it is for users if the checked behaviour breaks. Start from the risk's **Impact**: High → Critical, Medium → Major, Low → Minor.
     - **Priority** (`High / Medium / Low`): how soon the case should run or be automated. Start from the risk's **Priority**.
     - Change either one only with a one-line reason in Notes. With no risk (`-`), choose both from the requirement and give the reason in Notes.
     - **Automatable**: `Yes`, or `No: <reason>` when a test cannot check it, for example a check by eye, an external email or a third-party service the tests cannot reach.
7. **Check each case** against `references/case-checklist.md` and fix what fails.
8. **Stop for review.** **Status** stays `Draft`. Approval is a human gate (see `CLAUDE.md`).

## Output

A short summary:

- a table of the new cases: ID, title, type, suggested severity, suggested priority, automatable, and the reason for each value that does not follow the risk or is `No`
- the open questions and assumptions, which also go in each case's Notes
- which coverage-matrix rows would change (do not edit the matrix)

Then say that the human review is next: the human checks the cases and the suggested severity, priority and automatable values, then runs `/publish-tests` with the cases to approve.
