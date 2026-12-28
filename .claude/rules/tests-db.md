---
paths: ['tests/db/**']
---

# Rules for DB tests

- The database is read-only: create and delete through the API, read through `userDb`
- Check exact stored values, such as lowercase email, role and row counts
- For secrets check the format, never the plain value
- Delete what the test created in `finally`, then assert it is gone
