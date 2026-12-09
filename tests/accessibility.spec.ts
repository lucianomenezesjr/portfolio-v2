import {test,expect} from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

test('PT-BR home has no critical axe violations',async({page})=>{
  await page.goto('/pt');
  const results=await new AxeBuilder({page}).analyze();
  expect(results.violations.filter(({impact})=>impact==='critical'||impact==='serious')).toEqual([]);
});

test('EN home exposes the primary landmarks',async({page})=>{
  await page.goto('/en');
  await expect(page.getByRole('banner')).toBeVisible();
  await expect(page.getByRole('navigation')).toBeVisible();
  await expect(page.getByRole('main')).toBeVisible();
  await expect(page.locator('footer')).toBeVisible();
});
