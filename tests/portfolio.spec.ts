import {test,expect} from '@playwright/test';
test('locale and case study',async({page})=>{await page.goto('/pt');await expect(page.locator('h1')).toContainText('Inteligência');await page.getByRole('link',{name:'EN',exact:true}).click();await expect(page.locator('h1')).toContainText('Intelligence');await page.locator('a[href="/en/work/ai-fraud-detection"]').first().click();await expect(page.locator('h1')).toHaveText('AI Fraud Detection')});
test('theme persists',async({page})=>{await page.goto('/pt');await page.getByRole('button',{name:'Alternar tema'}).click();const theme=await page.locator('html').getAttribute('data-theme');await page.reload();await expect(page.locator('html')).toHaveAttribute('data-theme',theme!)});
test('mobile no horizontal overflow',async({page})=>{await page.setViewportSize({width:390,height:844});await page.goto('/pt');expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390)});

test('selected work uses the approved responsive composition',async({page})=>{
  for (const width of [1920,1440,1280]) {
    await page.setViewportSize({width,height:900});
    await page.goto('/pt#work');
    await expect(page.getByRole('heading',{name:'Engenharia aplicada.'})).toBeVisible();
    await expect(page.locator('.project-visual')).toHaveCount(3);
    await expect(page.locator('.projects-featured .project strong')).toHaveText(['AI Fraud Detection','Plataforma Digital UniSENAI Sorocaba','FieldOps']);
    await page.screenshot({path:`test-results/selected-work-${width}.png`,fullPage:false});
  }
  await page.setViewportSize({width:1440,height:900});
  await page.goto('/pt#work');
  const cards=page.locator('.projects-featured .project');
  const main=await cards.nth(0).boundingBox(); const secondary=await cards.nth(1).boundingBox(); const third=await cards.nth(2).boundingBox();
  expect(Math.abs((main?.x ?? 0)-(secondary?.x ?? 0))).toBeLessThan(2);
  expect((main?.width ?? 0)).toBeGreaterThan((secondary?.width ?? 0));
  expect((secondary?.y ?? 0)).toBeGreaterThan((main?.y ?? 0));
  expect(Math.abs((secondary?.y ?? 0)-(third?.y ?? 0))).toBeLessThan(2);
  await page.setViewportSize({width:390,height:844});
  await page.goto('/pt#work');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await expect(page.locator('.projects-featured .project')).toHaveCount(3);
});

test('formal experience remains usable without loading the optional game',async({page})=>{
  const consoleErrors:string[]=[];
  page.on('console',message=>{if(message.type()==='error')consoleErrors.push(message.text())});
  await page.goto('/pt#experience');
  await expect(page.getByRole('heading',{name:'Experiência profissional.'})).toBeVisible();
  await expect(page.getByRole('heading',{name:'Full Stack Developer III',exact:true})).toBeVisible();
  await expect(page.locator('.hero-secondary')).toHaveAttribute('href','/curriculum.pdf');
  await expect(page.locator('.career-quest-section')).toHaveCount(0);
  expect(consoleErrors).toEqual([]);
  await page.screenshot({path:'test-results/formal-experience.png',fullPage:false});
});

test('technical capabilities presents the primary domains and complementary stack',async({page})=>{
  await page.goto('/pt#capabilities');
  await expect(page.getByRole('heading',{name:'Backend, dados e IA aplicada.'})).toBeVisible();
  await page.screenshot({path:'test-results/capabilities-desktop.png',fullPage:false});
  await expect(page.locator('.capability-static-card')).toHaveCount(3);
  await expect(page.getByText('SQL Server',{exact:true})).toBeVisible();
  await expect(page.getByText('COMPETÊNCIAS COMPLEMENTARES',{exact:true})).toBeVisible();
  await page.goto('/en#capabilities');
  await expect(page.getByRole('heading',{name:'Backend, data and applied AI.'})).toBeVisible();
  await page.setViewportSize({width:390,height:844});
  await page.goto('/pt#capabilities');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/capabilities-mobile.png',fullPage:false});
});

test('engineering lab documents Gepeto without overstating hardware status',async({page})=>{
  await page.goto('/pt#lab');
  await expect(page.getByRole('heading',{name:'Além do ambiente de produção.'})).toBeVisible();
  await expect(page.getByText('GEPETO',{exact:true})).toBeVisible();
  await expect(page.getByText('ARCHITECTURE / SYSTEM MAP')).toBeVisible();
  await expect(page.getByText('software em desenvolvimento')).toBeVisible();
  await page.screenshot({path:'test-results/engineering-lab-desktop.png',fullPage:false});
  await page.setViewportSize({width:390,height:844});
  await page.goto('/pt#lab');
  expect(await page.evaluate(()=>document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
  await page.screenshot({path:'test-results/engineering-lab-mobile.png',fullPage:false});
  await page.goto('/en#lab');
  await expect(page.getByRole('heading',{name:'Beyond the production environment.'})).toBeVisible();
});

test('homepage editorial review covers locales, themes and responsive layout',async({page})=>{
  for (const locale of ['pt','en'] as const) {
    await page.setViewportSize({width:1440,height:1000});
    await page.goto(`/${locale}`);
    await page.screenshot({path:`test-results/homepage-${locale}-desktop-dark.png`,fullPage:true});
    await page.getByRole('button',{name:locale === 'pt' ? 'Alternar tema' : 'Toggle theme'}).click();
    await page.screenshot({path:`test-results/homepage-${locale}-desktop-light.png`,fullPage:true});
    await page.setViewportSize({width:390,height:844});
    await page.screenshot({path:`test-results/homepage-${locale}-mobile-light.png`,fullPage:true});
  }
});
