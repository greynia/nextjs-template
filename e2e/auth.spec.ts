import { test, expect } from "@playwright/test";

test.describe("auth guard", () => {
  test("unauthenticated user is redirected to /login", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveURL("/login");
  });

  test("login with valid credentials → dashboard", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "admin@example.com");
    await page.fill("#password", "password123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/");
    await expect(page.getByText("歡迎回來")).toBeVisible();
  });

  test("authenticated user visiting /login is redirected to home", async ({
    page,
  }) => {
    // login first
    await page.goto("/login");
    await page.fill("#email", "admin@example.com");
    await page.fill("#password", "password123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/");

    // try to revisit login
    await page.goto("/login");
    await expect(page).toHaveURL("/");
  });

  test("logout clears session and returns to /login", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "admin@example.com");
    await page.fill("#password", "password123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/");

    // open user menu and click sign out
    await page.getByRole("button", { name: /admin/i }).click();
    await page.getByText("登出").click();
    await expect(page).toHaveURL("/login");
  });

  test("invalid credentials show error message", async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "wrong@example.com");
    await page.fill("#password", "wrongpassword");
    await page.click('button[type="submit"]');
    await expect(page.getByRole("alert")).toBeVisible();
  });
});
