import { test, expect } from "@playwright/test";

test.describe("supplier module", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/login");
    await page.fill("#email", "admin@example.com");
    await page.fill("#password", "password123");
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL("/");
  });

  test("supplier list is accessible from sidebar", async ({ page }) => {
    await page.getByRole("link", { name: "供應商管理" }).click();
    await expect(page).toHaveURL("/supplier");
    await expect(page.getByRole("heading", { name: "供應商管理" })).toBeVisible();
  });

  test("supplier list shows mock data", async ({ page }) => {
    await page.goto("/supplier");
    await expect(page.getByText("台灣材料有限公司")).toBeVisible();
  });

  test("keyword filter updates URL and filters list", async ({ page }) => {
    await page.goto("/supplier");
    const input = page.getByPlaceholder("搜尋名稱/代碼");
    await input.fill("台灣");
    await input.blur();
    await expect(page).toHaveURL(/keyword=台灣/);
    await expect(page.getByText("台灣材料有限公司")).toBeVisible();
    await expect(page.getByText("全球零件股份有限公司")).not.toBeVisible();
  });

  test("ADMIN can access new supplier page", async ({ page }) => {
    await page.goto("/supplier/new");
    await expect(page.getByRole("heading", { name: "新增供應商" })).toBeVisible();
  });

  test("USER cannot access new supplier page", async ({ page }) => {
    // re-login as USER
    await page.goto("/login");
    await page.fill("#email", "user@example.com");
    await page.fill("#password", "password123");
    await page.click('button[type="submit"]');
    await page.goto("/supplier/new");
    // permission gate redirects back to list
    await expect(page).toHaveURL("/supplier");
  });

  test("supplier detail page loads correctly", async ({ page }) => {
    await page.goto("/supplier/1");
    await expect(page.getByText("台灣材料有限公司")).toBeVisible();
    await expect(page.getByText("SUP-001")).toBeVisible();
  });
});
