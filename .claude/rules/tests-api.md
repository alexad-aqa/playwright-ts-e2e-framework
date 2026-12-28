---
paths: ['tests/api/**']
---

# Rules for API tests

- Assert the status code and the body
- Error texts come from `API_ERRORS` in `app/api/errorMessages.ts`, never inline
- Payloads come from the data builders in `app/data/`
- Permission cases: logged out gets 401, a student on an admin action gets 403
- Delete what the test creates in `finally`, or let a fixture do it
- DDT: the cases are in `app/data/*.data.ts` with a `verify(response)`
