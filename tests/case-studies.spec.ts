import { test, expect } from "@playwright/test";

for (const slug of ["ai-fraud-detection", "unisenai", "fieldops"]) {
  test(`${slug} renders an evidence-led case study`, async ({ page }) => {
    await page.goto(`/pt/work/${slug}`);
    await expect(page.locator("h1")).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Arquitetura do sistema" }),
    ).toBeVisible();
    if (slug === "unisenai") {
      await page.getByText("Explorar ecossistema e casos de uso").click();
    }
    await expect(
      page.getByRole("heading", { name: "Casos de uso" }),
    ).toBeVisible();
    await expect(page.locator("video")).toHaveCount(0);
    const bodyText = await page.locator("body").innerText();
    expect(bodyText).not.toContain("/home/lucianojr");
    expect(bodyText).not.toContain("case-readme");
    await page.getByRole("tab", { name: "Componentes" }).click();
    await expect(page.locator(".flow-canvas")).toBeVisible();
    await expect(page.locator(".flow-controls button")).toHaveCount(3);
    await page.locator(".arch-node").first().click();
    await expect(page.locator(".inspector h3")).toBeVisible();
    expect(
      await page.locator(".architecture-text-node").count(),
    ).toBeGreaterThan(2);
    const picker = page.locator(".case-picker-trigger");
    await expect(picker).toBeVisible();
    await picker.click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await page.keyboard.press("Escape");
    expect(await page.locator(".step-list button").count()).toBeGreaterThan(2);
    await page.getByRole("button", { name: "Próxima →" }).click();
    await expect(page.locator(".step-detail h3")).toBeVisible();
    await page.getByRole("button", { name: "Reiniciar" }).click();
    if (slug === "ai-fraud-detection") {
      await page.getByRole("tab", { name: "Contêineres" }).click();
      await expect(page.locator(".worker-cycle-edge")).toHaveCount(1);
    }
  });
}

test("case study keeps navigation and layout usable on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/en/work/ai-fraud-detection");
  await expect(
    page.getByRole("heading", { name: "System architecture" }),
  ).toBeVisible();
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(390);
  await page.screenshot({
    path: "test-results/case-study-mobile.png",
    fullPage: false,
  });
});

test("case study has language parity", async ({ page }) => {
  await page.goto("/pt/work/fieldops");
  await expect(
    page.getByRole("heading", { name: "Arquitetura do sistema" }),
  ).toBeVisible();
  await page.getByRole("link", { name: "Mudar para inglês" }).click();
  await expect(page).toHaveURL(/\/en\/work\/fieldops/);
  await expect(
    page.getByRole("heading", { name: "System architecture" }),
  ).toBeVisible();
});

for (const slug of ["ai-fraud-detection", "unisenai", "fieldops"]) {
  test(`${slug} visual review at approved sizes`, async ({ page }) => {
    for (const [width, height] of [
      [1920, 1080],
      [1440, 900],
      [768, 1024],
      [390, 844],
    ]) {
      await page.setViewportSize({ width, height });
      await page.goto(`/pt/work/${slug}`);
      await expect(page.locator("h1")).toBeVisible();
      await page.screenshot({
        path: `test-results/${slug}-${width}x${height}.png`,
        fullPage: true,
      });
    }
    await page.setViewportSize({ width: 1440, height: 900 });
    await page.goto(`/pt/work/${slug}#architecture`);
    await page.getByRole("tab", { name: "Componentes" }).click();
    await page.locator(".arch-node").first().click();
    await page.screenshot({
      path: `test-results/${slug}-architecture-components-selected.png`,
      fullPage: false,
    });
    const cases = page.locator('select[aria-label="Selecionar caso de uso"]');
    if (slug === "unisenai") await page.getByText("Explorar ecossistema e casos de uso").click();
    if (await cases.count()) await cases.selectOption({ index: 1 });
    await page.locator(".step-list button").nth(1).click();
    await page.screenshot({
      path: `test-results/${slug}-use-case-step-02.png`,
      fullPage: false,
    });
  });
}
