# Design techniques

Use the ones that fit the requirement. Each example comes from this app.

## Equivalence classes and boundary values

Split an input into groups that the app treats the same, then test one value per group and the values at each edge.

| Input            | Valid group            | Invalid groups and edges                              |
| ---------------- | ---------------------- | ----------------------------------------------------- |
| Sign-up name     | 2 or more characters   | 1 character, spaces only, empty                       |
| Sign-up password | 8 or more characters   | 7 characters (the edge), empty                        |
| Sign-up email    | `name@domain` form     | missing `@`, `user@`, uppercase (stored in lowercase) |
| File upload      | within 5 MB            | just over 5 MB, a wrong file type                     |
| Login attempts   | up to 20 in 15 minutes | the 21st attempt (429)                                |

Test the edge itself (7 and 8 characters), not only far-away values.

## Roles and permissions

Build a small matrix of who can do what, then pick the cells that matter. The server answers 401 when nobody is logged in and 403 when a student calls an admin action.

| Action                      | Logged out | Student | Admin   |
| --------------------------- | ---------- | ------- | ------- |
| Read the public course list | allowed    | allowed | allowed |
| Read admin course data      | 401        | 403     | allowed |
| Change a course             | 401        | 403     | allowed |

Every rule that says "only X can ..." needs a case for X (allowed) and a case for someone else (refused).

## State and transitions

List the states of the object, the events that move it, and the moves that must not be possible.

- Course progress: In progress → Completed, only after every chapter is done and the homework is accepted.
- Session: created at sign-up or sign-in, deleted at sign-out, expires after 7 days.
- Enrollment: not enrolled → enrolled → access to content. Content stays closed without enrollment.

Cover each valid move once, and the moves that should be refused when the requirement says so.

## Decision tables

Use them when several conditions together decide the result. List the combinations, merge the ones that give the same result, and keep one row per distinct outcome.

| Course published | Student enrolled | Result for the student               |
| ---------------- | ---------------- | ------------------------------------ |
| no               | any              | the course is not visible            |
| yes              | no               | the description only, content closed |
| yes              | yes              | the content opens                    |

## Negative and error cases

For each action ask what happens when the input is wrong, the user is not allowed, the object is missing, or the request is repeated. Write the exact error: the status code and the message from `app/api/errorMessages.ts`, or the text on the screen.

## One case or a table of cases (DDT)

- **One case with steps:** one flow where later steps depend on earlier ones (TC-001, TC-005).
- **A `Cases` table:** the same flow repeated with different data and results (TC-002, TC-003). Keep the rows short: data and expected result.

## Choosing the level

- A rule about input or permissions: `api`.
- Something only visible on one screen or form: `ui`.
- A journey across roles that matters to the business: `e2e`. Keep these few.
- Something that cannot be seen through the API, such as how a value is stored: `db`.
