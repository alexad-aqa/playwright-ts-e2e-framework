# Bug report

Use this when the cause is an app bug. Keep it short and factual. The strategy asks for the steps, the expected and actual results, and the trace or screenshot.

```
Title:       <what is wrong, in one line>
Test case:   TC-### <title>   (spec: tests/<type>/<file>)
Environment: webserver | local | stg, app commit if known, browser (Desktop Chrome)
Severity:    high | medium | low  (a guess, say why in one line)
Frequency:   every run | N of M runs

Steps
1. ...
2. ...

Expected
<from the case file or the requirement, with the exact text or status>

Actual
<what happened: exact text, status code, response body, screen>

Evidence
- error line and failing step
- screenshot, trace.zip or the path in test-results/
- relevant app code, as file:line in ../dojo.lms.lite (read-only)

Notes
Ruled out: environment, test data, test code, flakiness (say how).
```

## Rules

- Quote the app's own texts exactly, in Ukrainian where the app uses it.
- Write what happened, not who is to blame.
- Do not paste passwords, tokens or `.env` values.
- Do not file it anywhere. Give it to the human.
