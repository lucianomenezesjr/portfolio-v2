import { test, expect } from '@playwright/test';

const viewports = [
  { name: 'wide', width: 1920, height: 1080 },
  { name: 'desktop', width: 1440, height: 900 },
  { name: 'laptop', width: 1280, height: 800 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'mobile', width: 390, height: 844 },
] as const;

for (const locale of ['pt','en'] as const) {
  for (const theme of [
    { name: 'electric-blue', value: 'dark' },
    { name: 'blueprint', value: 'light' },
  ] as const) {
    for (const viewport of viewports) {
      test(`${locale} / ${theme.name} visual evidence / ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize(viewport);
        await page.addInitScript((value) => localStorage.setItem('theme', value), theme.value);
        await page.goto(`/${locale}`);
        await expect(page.locator('html')).toHaveAttribute('data-theme', theme.value);
        await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
        await expect(page.getByRole('navigation')).toBeVisible();
        await expect(page.locator('.globe')).toBeVisible();
        await expect(page.locator('.globe [tabindex="0"]')).toBeVisible();
        await expect(page.getByText(/SOROCABA \/ 23\.5015° S \/ 47\.4526° W/)).toBeVisible();
        await expect(page.locator('main section')).toHaveCount(6);
        expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(viewport.width);
        await page.screenshot({ path: `test-results/${locale}-${theme.name}-${viewport.name}.png`, fullPage: true });
      });
    }
  }
}

test('indexed navigation and locale parity', async ({ page }) => {
  await page.goto('/pt');
  await expect(page.getByRole('navigation')).toContainText('PROJETOS');
  await page.getByRole('navigation').getByRole('link', { name: /PROJETOS/ }).click();
  await expect(page).toHaveURL(/\/pt#work$/);
  await page.getByRole('link', { name: 'EN', exact: true }).click();
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.getByRole('heading', { level: 1 })).toContainText('Intelligence');
  await expect(page.getByRole('navigation')).toContainText('WORK');
});

test('globe controls are keyboard reachable and labeled', async ({ page }) => {
  await page.goto('/pt');
  await expect(page.getByText('SOROCABA / 23.5015° S / 47.4526° W')).toBeVisible();
  const locate = page.getByRole('button', { name: 'LOCALIZAR' });
  const rotation = page.getByRole('button', { name: /rotação|rotation/i });
  await expect(locate).toBeVisible();
  await expect(rotation).toBeVisible();
  await locate.focus();
  await expect(locate).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(rotation).toBeFocused();
});
