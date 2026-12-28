---
description: Re-run the second-agent review of the test changes on this branch, for example after I edit the code (read-only)
argument-hint: [TC-### or file paths, default is the whole branch]
---

Use the `test-reviewer` agent to review: $ARGUMENTS

If the argument is empty, review the current branch against `main` plus uncommitted changes.

Show me the verdict and findings. Do not fix anything. I decide what to change.
