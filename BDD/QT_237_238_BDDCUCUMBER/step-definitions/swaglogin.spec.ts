import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';

setDefaultTimeout(30000);

let browser: Browser;
let page: Page;


Given('the user is on the SwagLabs login page', async function () {
  
     browser = await chromium.launch({
        headless: false
    });

    const context = await browser.newContext();

    page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');

});

When('the user enters username {string}', async function (string) {
  await page.locator('#user-name').fill(string);

});

When('the user enters password {string}', async function (string) {
  await page.locator('#password').fill(string);
});

When('the user clicks the Login button', async function () {
 
    await page.locator('#login-button').click();
});

Then('the user should be logged into SwagLabs', async function () {
  
  await expect(page).toHaveURL(/inventory.html/);

    await expect(page.locator('.title')).toHaveText('Products');
    await page.waitForTimeout(3000);
    console.log('SwagLabs login successful');

    await browser.close();

  
});