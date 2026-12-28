# Waiting for a request after a click

Use this when the next step depends on a background request that a click starts, for example submitting homework and needing the new id.

## Pattern

Start waiting before the click, then await the promise after it. The page-object method owns the wait. A spec never calls `page.waitForResponse`.

```ts
async submitHomework(): Promise<string> {
  const responsePromise = this.page.waitForResponse(
    (res) =>
      res.request().method() === 'POST' &&
      /\/chapters\/[^/]+\/homework$/.test(new URL(res.url()).pathname),
  );
  await this.locators.homeworkSubmitButton.click();

  const response = await responsePromise;
  if (!response.ok()) throw new Error(`Homework submit failed: ${response.status()}`);
  const { id } = (await response.json()) as { id: string };
  return id;
}
```

## Rules

1. **Start the wait before the action.** If you await it after the click, the response may already be gone.
2. **Make the predicate narrow:** the method and the path (`new URL(res.url()).pathname`), not a loose `includes`. Do not filter on the status in the predicate: a 500 would end as a timeout instead of a clear failure.
3. **Page objects do not assert.**
   - To return data the next step needs (an id), fail fast with a plain `throw new Error(...)` when the response is not ok, as above.
   - When the spec has to check the status or the body, return the `Response` and let the spec assert.
4. **One wait per request you need.** If one click fires several requests, wait for the one whose data you use.
5. **No `waitForTimeout` and no `networkidle`.** For a slow request, pass `{ timeout: 30_000 }` to the wait.
6. **Do not mock** with `page.route` unless the test case asks for it.
7. **Cleanup of what the UI created.** If the UI creates something the test must remove, return its id from the action and delete it through a fixture or a helper (see `write-fixtures`).

## Existing code

`CourseLearnPage.submitHomework()` follows this pattern, except that it asserts with `expect(response.ok()).toBeTruthy()`. That is the known exception in `app-code.md`. New code throws instead.
