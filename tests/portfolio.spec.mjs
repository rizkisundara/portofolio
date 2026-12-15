import {test,expect} from '@playwright/test'
for(const width of [320,360,390,430,768,1024,1366,1440,1920,2560]){
 test('Home and project at '+width,async({page})=>{
   await page.setViewportSize({width,height:900})
   await page.goto('/')
   await expect(page.locator('time')).not.toBeEmpty()
   await expect(page.locator('.card:visible')).toHaveCount(7)
   await expect(page.locator('.card').nth(0)).toHaveAttribute('data-project', 'catatin')
   await expect(page.locator('.card').nth(1)).toHaveAttribute('data-project', 'lagakami')
   await expect.poll(()=>page.locator('.portrait').evaluate(img=>img.naturalWidth)).toBeGreaterThan(0)
   await page.evaluate(()=>document.fonts.ready.then(()=>true))
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
   await page.locator('#language').click()
   await expect(page.locator('html')).toHaveAttribute('lang','en')
   await page.locator('[data-filter="personal"]').click()
   await expect(page.locator('.card:visible')).toHaveCount(2)
   await page.locator('[data-filter="enterprise"]').click()
   await expect(page.locator('.card:visible')).toHaveCount(5)
   await page.locator('[data-skill="Go"]').click()
   await expect(page.locator('.match:visible')).toHaveText([
     'Medical Case Management',
     'Healthcare Provider Portal',
   ])
   await page.locator('header [data-cv]').click()
   await expect(page.locator('dialog a[download]')).toHaveCount(2)
   await page.keyboard.press('Escape')
   await page.locator('[data-project="approval"] .project-detail').click()
   await page.reload()
   await expect(page.locator('.study h1')).toHaveText('Centralized Approval')
   await expect(page.locator('html')).toHaveAttribute('lang','en')
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth)).toBeTruthy()
 })
}