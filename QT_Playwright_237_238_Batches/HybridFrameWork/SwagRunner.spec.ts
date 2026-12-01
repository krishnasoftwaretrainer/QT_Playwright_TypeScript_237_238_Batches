import { test } from '@playwright/test';
import { SwagLoginPage } from '../HybridFrameWork/swagloginpom';
import { SortProductsPage } from './swagsortprodpom';
import { addtocartproductsPage } from './swagaddtocartpom';
import { CartLogoClickPage } from './cartlogopom';
import { CheckoutPage } from './checkoutpom';

import loginData from '../HybridFrameWork/swagtestdata.json';
import dotenv from 'dotenv';
dotenv.config({ path: './HybridFrameWork/.env' });

test('Swag E2E Test-1', async ({ page }) => {

     await page.goto(process.env.URL!);

  const loginPageInstance = new SwagLoginPage(page);
  const sortProductsPageInstance = new SortProductsPage(page);
    const addtocartproductsPageInstance = new addtocartproductsPage(page);
    const cartLogoClickPageInstance = new CartLogoClickPage(page);
    const checkoutPageInstance = new CheckoutPage(page);

  await loginPageInstance.loginToApplication(
    loginData.login.username,
    loginData.login.password
  );
    await page.waitForTimeout(1000);
    await sortProductsPageInstance.sortProducts();
      await page.waitForTimeout(1000);
    await addtocartproductsPageInstance.cartproducts();
        await page.waitForTimeout(1000);
    await cartLogoClickPageInstance.cartlogoclick();
  await checkoutPageInstance.checkout();
  await page.waitForTimeout(3000);

});