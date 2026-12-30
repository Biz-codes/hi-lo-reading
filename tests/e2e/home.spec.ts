import { expect, test } from "@playwright/test";

test("home page shows the app name", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Hi-Lo Reading");
  // `getByRole` only matches elements that are visible to users, which matters
  // with Cache Components: previously visited pages stay in the DOM, hidden.
  await expect(
    page.getByRole("heading", { level: 1, name: "Hi-Lo Reading" }),
  ).toBeVisible();
});

test("health check responds over HTTP", async ({ request }) => {
  const response = await request.get("/api/health");

  expect(response.status()).toBe(200);
  expect(await response.json()).toEqual({ status: "ok" });
});
