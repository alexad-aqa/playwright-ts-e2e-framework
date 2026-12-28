---
paths: ['tests/api/**']
---

# Rules for API tests

- Assert the status code and the body
- Error texts come from `API_ERRORS` in `app/api/errorMessages.ts`, never inline
- Payloads come from the data builders in `app/data/`
- Permission cases: logged out gets 401, a student on an admin action gets 403
- Prefer the user fixtures (`newStudentSignUp`, `newStudentLogin`) for new students; they clean up after the test
- Delete what the test creates with a fixture when one fits; use `finally` only when none does
- DDT: the cases are in `app/data/*.data.ts` with a `verify(response)`
