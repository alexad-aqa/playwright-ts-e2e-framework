---
description: Stage 1. Turn a requirement into draft test cases for human review
argument-hint: <requirement text or path to a file>
---

Use the `test-planner` agent on this requirement:

$ARGUMENTS

If the argument is a file path, read that file as the requirement.

When the agent finishes, show me its summary table and open questions. Then stop. Do not approve the cases or continue. I review the files in `docs/testing/test-cases/`, edit them if needed, and run `/publish-tests` when I approve.
