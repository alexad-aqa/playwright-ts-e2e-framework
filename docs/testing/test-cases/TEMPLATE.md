# TC-000: Short, specific title

> One or two sentences in plain language: what the test checks and why it matters.

|                 |                                               |
| --------------- | --------------------------------------------- |
| **ID**          | TC-000                                        |
| **Type**        | UI / API / End-to-end / Database check        |
| **Priority**    | High / Medium / Low                           |
| **Severity**    | Critical / Major / Minor                      |
| **Automatable** | Yes / No: why it cannot be automated          |
| **Who**         | Student / Administrator / Visitor             |
| **Status**      | Draft                                         |
| **Automated**   | No                                            |
| **Spec**        | -                                             |
| **Requirement** | Link or short quote of the requirement        |
| **Risk**        | R# from `docs/testing/risk-analysis.md`, or - |
| **TMS ID**      | -                                             |

## Before the test

- What must exist before the test starts (accounts, courses, data), and how it is created.

## Steps

**1. What the user or the API does**

- **What happens:** The action, with the page, button or endpoint.
- **Expected result:** What must be true afterwards. Give exact texts, status codes or stored values.

**2. Next action**

- **What happens:**
- **Expected result:**

For data-driven tests (several inputs, one flow), use a numbered list of steps and a `## Cases` table with `#`, `Data` and `Expected result` columns, as in TC-002 and TC-003.

## After the test

- What the test removes or leaves behind.

## Notes

Technical details for developers and testers.

- **Tags:** `@type` `@suite`.
- **Run:** `ENV=webserver npx playwright test --grep "TC-000"`.
- **Open questions and assumptions:** anything the reviewer must confirm.

<!--
Status values: Draft → Approved (only a human, or /publish-tests after the human says so) → Automated.
Set Automated to "Yes" and fill in Spec when the test is written.
Cases written before the Status row existed count as Automated when they say "Automated: Yes".
-->
