import {test, expect} from '@playwright/test';

for (const slug of ['ai-fraud-detection', 'unisenai', 'fieldops']) {
  test(`${slug} renders an evidence-led case study`, async ({page}) => {
    await page.goto(`/pt/work/${slug}`);
    await expect(page.locator('h1')).toBeVisible();
    await expect(page.getByRole('heading', {name: 'Explore o sistema.'})).toBeVisible();
    await expect(page.getByRole('heading', {name: 'Siga uma operação real.'})).toBeVisible();
    await expect(page.locator('video')).toHaveCount(0);
    await page.getByRole('tab', {name: 'components'}).click();
    await expect(page.locator('.flow-canvas')).toBeVisible();
    await page.locator('.arch-node').first().click();
    await expect(page.locator('.inspector h3')).toBeVisible();
    await page.getByRole('button', {name: 'Próxima →'}).click();
    await expect(page.locator('.step-detail h3')).toBeVisible();
  });
}

test('case study keeps navigation and layout usable on mobile', async ({page}) => {
  await page.setViewportSize({width: 390, height: 844});
  await page.goto('/en/work/ai-fraud-detection');
  await expect(page.getByRole('heading', {name: 'Explore the system.'})).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path: 'test-results/case-study-mobile.png', fullPage: false});
});

test('case study has language parity', async ({page}) => {
  await page.goto('/pt/work/fieldops');
  await expect(page.getByRole('heading', {name: 'Explore o sistema.'})).toBeVisible();
  await page.getByRole('link', {name: 'Mudar para inglês'}).click();
  await expect(page).toHaveURL(/\/en\/work\/fieldops/);
  await expect(page.getByRole('heading', {name: 'Explore the system.'})).toBeVisible();
});
