import {test, expect} from '@playwright/test';

test('Simple Alert:Accept', async ({ page }) => {
  await page.goto('https://www.demoblaze.com/index.html');
  //await page.pause();
  await page.getByText('Nexus 6').first().click();
  await page.getByRole('link', { name: 'Add to cart' }).click();
  await page.waitForTimeout(3000);
  page.on('dialog', async dialog => {
    console.log(`Dialog message: ${dialog.message()}`);
    await dialog.accept();
  });
    await page.waitForTimeout(3000);

});