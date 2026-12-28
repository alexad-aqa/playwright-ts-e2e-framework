# Templates

Copy the closest existing file (`UserController`, `EnrollmentController`, `course.helper.ts`) and adapt it.

## Endpoint

`app/api/endpoints.ts`:

```ts
export const API_ENDPOINTS = {
  admin: {
    courses: '/api/admin/courses',
  },
  chapters: {
    homework: (chapterId: string) => `/api/chapters/${chapterId}/homework`,
  },
};
```

## Controller

```ts
import { API_ENDPOINTS } from '@api/endpoints';
import { getRequiredEnv } from '@config/env';
import { type APIRequestContext } from '@playwright/test';

export class UserController {
  constructor(private request: APIRequestContext) {}

  async signOut() {
    return this.request.post(API_ENDPOINTS.auth.signOut, {
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }

  async login(credentials: Credentials) {
    return this.request.post(API_ENDPOINTS.auth.signIn, {
      data: credentials,
      headers: { Origin: new URL(getRequiredEnv('BASE_URL')).origin },
    });
  }
}
```

Copy the import paths from the controller you are extending. A GET request needs no `Origin`. The method returns the response untouched, with no status check and no `.json()`.

## Helper

A helper takes the `APIRequestContext` (the logged-in user), builds the controller, and expects success. `app/helpers/course.helper.ts`:

```ts
export async function createCourse(
  adminRequest: APIRequestContext,
  overrides?: Partial<CoursePayload>,
): Promise<CreatedCourse> {
  const payload = buildCourse(overrides);
  const response = await new CoursesController(adminRequest).createCourse(payload);
  await expect(response).toBeOK();
  return { ...((await response.json()) as { id: string }), title: payload.title };
}
```

Payloads come from the builders in `app/data/` (`buildCourse`). A cleanup helper (`deleteCourse`) expects success the same way, with a message such as `cleanup: delete course <id>`.

## Using it in an API spec

The spec asserts on the raw response:

```ts
const response = await userController.signOut();
expect(response.status()).toBe(200);
expect(await response.json()).toEqual({ ok: true });
```

Do not assert inside the controller to avoid writing this.

## Wiring

- Controller in a spec or helper: the `APIRequestContext` comes from the auth fixtures (`adminLogin` for an admin, the student's request for a student).
- When setup needs the controller in many tests, a fixture builds it. See `write-fixtures`.
- Whether specs may call `new XController(request)` directly is an open decision in `docs/framework-requirements.md`. Follow what the neighbouring specs do.
