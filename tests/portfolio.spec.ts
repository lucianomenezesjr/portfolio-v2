import {test,expect} from '@playwright/test';
test('locale and case study',async({page})=>{await page.goto('/pt');await expect(page.locator('h1')).toContainText('Inteligência');await page.getByRole('link',{name:'EN',exact:true}).click();await expect(page.locator('h1')).toContainText('Intelligence');await page.getByRole('link',{name:/AI Fraud Detection/}).click();await expect(page.locator('h1')).toHaveText('AI Fraud Detection')});
test('theme persists',async({page})=>{await page.goto('/pt');await page.getByRole('button',{name:'Alternar tema'}).click();const theme=await page.locator('html').getAttribute('data-theme');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme!)});
test('mobile no horizontal overflow',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/pt');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)});

test('selected work uses the approved responsive composition',async({page})=>{
  for (const width of [1920,1440,1280]) {
    await page.setViewportSize({width,height:900});
    await page.goto('/pt#work');
    await expect(page.getByRole('heading',{name:'Engenharia aplicada.'})).toBeVisible();
    await expect(page.locator('.project-visual')).toHaveCount(3);
    await page.screenshot({path:`test-results/selected-work-${width}.png`,fullPage:false});
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/pt#work');
  const cards=page.locator('.projects-featured .project');
  const main=await cards.nth(0).boundingBox(); const secondary=await cards.nth(1).boundingBox(); const third=await cards.nth(2).boundingBox();
  expect(main?.x).toBeLessThan(secondary?.x ?? 0);
  expect(Math.abs((secondary?.y ?? 0)-(third?.y ?? 0))).toBeGreaterThan(20);
  await page.setViewportSize({width:390,height:844});
  await page.goto('/pt#work');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(page.locator('.projects-featured .project')).toHaveCount(3);
});

test('formal experience remains usable and Career Quest loads on demand',async({page})=>{
  const consoleErrors:string[]=[];
  page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text())});
  await page.goto('/pt#experience');
  await expect(page.getByRole('heading',{name:'Experiência que atravessa sistemas.'})).toBeVisible();
  await expect(page.getByText('Full Stack Developer III')).toBeVisible();
  await page.screenshot({path:'test-results/career-quest-inline-menu.png',fullPage:false});
  await page.getByRole('button',{name:'JOGAR'}).click();
  await expect(page.locator('.quest-viewport')).toBeVisible();
  await expect(page.locator('.quest-canvas canvas')).toBeVisible({timeout:10000});
  await expect(page.locator('img[src*="world-01-style-frame"]')).toHaveCount(0);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(500);
  await page.keyboard.up('ArrowRight');
  expect(consoleErrors).toEqual([]);
  await page.screenshot({path:'test-results/career-quest-inline-game.png',fullPage:false});
  await page.getByRole('button',{name:'Fechar'}).click();
  await expect(page.locator('.quest-menu')).toBeVisible();
});
