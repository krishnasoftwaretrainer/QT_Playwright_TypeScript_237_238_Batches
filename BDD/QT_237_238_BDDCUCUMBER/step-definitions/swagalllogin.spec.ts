import { Given, When, Then, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';

setDefaultTimeout(30000);

let browser: Browser;
let page: Page;


Given('the user opens the SwagLabs application', async function () {
    browser = await chromium.launch({headless: false});

    const context = await browser.newContext();

    page = await context.newPage();

    await page.goto('https://www.saucedemo.com/');


});

When('the user provides username {string}', async function (string) {
        await page.locator('#user-name').fill(string);

});

When('the user provides password {string}', async function (string) {
        await page.locator('#password').fill(string);
});

When('the user clicks on login button', async function () {
    await page.locator('#login-button').click();
});

Then('the user should get the login result', async function () {

    const errorMessage = page.locator('[data-test="error"]');

    await page.waitForTimeout(2000);

    if (page.url().includes('inventory.html')) {

        await expect(page.locator('.title')).toHaveText('Products');

        console.log('Login successful');

    } else {

        await expect(errorMessage).toBeVisible();

        console.log('Login unsuccessful - Error message displayed');

    }

    await browser.close();

});