---
name: create-api-controller
description: Create or extend an API controller, an endpoint in API_ENDPOINTS, or a helper in app/api/ and app/helpers/. Use when a test needs a request the framework does not send yet, or setup and cleanup through the API. Follows docs/framework/architecture.md. Does not run tests, commit or push.
---

The structure is in `docs/framework/architecture.md` (Controllers and helpers). The constraints are in `.claude/rules/app-code.md`. This skill is the procedure and the templates.

## The split

- **Controller** (`app/api/controllers/`): sends one request and returns the raw `APIResponse`. It checks nothing, so a test can assert on 401, 403 or 429 too.
- **Helper** (`app/helpers/`): calls a controller, expects success with `expect(response).toBeOK()`, returns typed data. Tests use helpers for setup and cleanup, and controllers when the response is the thing under test.

## Steps

1. **Check what exists** in `app/api/endpoints.ts`, `app/api/controllers/` and `app/helpers/`. Add a method to the controller that owns the resource before creating a new controller.
2. **Find the real contract.** Read the route handler in the app repo `../dojo.lms.lite` (read-only) for the method, path, body, status codes and error texts. Do not guess a body or a status.
3. **Add the endpoint** to `API_ENDPOINTS` in `app/api/endpoints.ts`. Paths with a parameter are functions.
4. **Add the controller method**: one request, raw response returned. See `references/templates.md`.
5. **Add the error texts** to `app/api/errorMessages.ts` when a test asserts them.
6. **Add a helper** when several tests need the same success-path call. Not for a one-off.
7. **Add a type** for a response body that a helper returns, next to the helper or in `app/data/`, following what is already there.
8. **Check statically:** `npm run format`, `npm run lint`, `npx tsc --noEmit`.
9. **Stop.** Do not run the test, commit or push.
10. **Report:** the files you changed, which contract details you read from the app, and which you assumed.

## Points that bite

- Every non-GET request needs an `Origin` header, or the app rejects it. Controllers build it from `BASE_URL`.
- Authentication is the cookie in the `APIRequestContext`. Which context a controller uses is decided by the fixture that builds it (see `write-fixtures`).
- Status codes the app uses: 401 logged out, 403 wrong role, 429 when the app is busy or the attempt limit is reached. See `architecture.md` → Known limits of the test environment.
- A controller never contains `expect`, and a helper never swallows a failed response.
