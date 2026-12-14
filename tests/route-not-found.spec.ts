import { test, expect } from "@playwright/test";

test("404 recovery rebuilds a valid route in Portuguese", async ({ page }) => {
  await page.goto("/pt/route-that-does-not-exist");
  await expect(page.getByRole("heading", { name: "Você saiu da rota." })).toBeVisible();
  await expect(page.getByText("SYS.ERR / HTTP 404")).toBeVisible();
  await expect(page.locator(".network-canvas svg")).toBeVisible();
  await page.locator('[data-next="true"]').click();
  await page.locator(".node-current").click();
  await expect(page.getByText("SOURCE", { exact: true }).last()).toBeVisible();
  await page.locator('[data-next="true"]').click();
  await page.locator('[data-next="true"]').click();
  await page.locator('[data-next="true"]').click();
  await page.locator('[data-next="true"]').click();
  await expect(page.locator(".recovery-status")).toContainText("Conexão restabelecida — redirecionando ao início...");
  await expect(page.locator(".recovery-redirect")).toBeVisible();
  await expect(page.getByText("CONNECTION / RESTORED")).toBeVisible();
});

test("404 recovery keeps the English route and mobile canvas usable", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/missing-route");
  await expect(page.getByRole("heading", { name: "You left the route." })).toBeVisible();
  await expect(page.getByRole("link", { name: "Return home" })).toHaveAttribute("href", "/en");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.getByRole("button", { name: "Request hint" }).click();
  await expect(page.locator('[data-next="true"]')).toHaveCount(1);
});
