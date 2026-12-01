import { Page,expect } from '@playwright/test';

export class CartLogoClickPage {

  page: Page;
 cartproductsclick: any;
  constructor(page: Page) {
    this.page = page;

    this.cartproductsclick = page.locator('//a[@aria-label="Cart, 3 items"]');
  }

  async cartlogoclick() {
    await this.cartproductsclick.click();
  await expect(this.page).toHaveURL('https://www.saucedemo.com/cart.html');
  }
}