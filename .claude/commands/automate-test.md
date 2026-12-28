---
description: Stage 2. Generate the Playwright automation for one approved test case
argument-hint: <TC-###>
---

Automate test case $ARGUMENTS. This command is the entry point and the gate: it checks the preconditions, hands the work to the `test-automator` agent, and stops for my review.

1. Find its file in `docs/testing/test-cases/`. If its **Status** row is not `Approved`, stop and tell me. If its **Automatable** row is `No`, stop and tell me the reason: the case stays manual.
2. Make sure I am on a feature branch, not `main`. Check with `git branch --show-current`. If I am on `main`, stop and tell me to create a branch.
3. Use the `test-automator` agent to write the spec, data and page-object changes.
4. Use the `test-reviewer` agent to review the changes. This step is mandatory: nothing reaches me before it has run.
5. If the verdict is `changes requested`, give its blockers and majors to the `test-automator` agent for one fix round, then review again. Fix only what the findings name. Never weaken an assertion to satisfy the review. Do not loop more than once.
6. Show me the list of changed files, the assumptions, the final verdict and every remaining finding. If the verdict is still `changes requested`, say so first. Then stop. I review the code before anything runs. The next step is `/run-test $ARGUMENTS`.
