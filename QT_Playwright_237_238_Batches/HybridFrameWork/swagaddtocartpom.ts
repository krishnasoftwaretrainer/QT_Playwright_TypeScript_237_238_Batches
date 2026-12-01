import { Page } from '@playwright/test';

export class addtocartproductsPage {

  page: Page;
  addtocart1: any;
  addtocart2: any;
  addtocart3: any;
  cartproductscount: any;
  constructor(page: Page) {
    this.page = page;

    this.addtocart1 = page.locator('#add-to-cart-sauce-labs-onesie');
    this.addtocart2 = page.locator("//button[@id='add-to-cart-test.allthethings()-t-shirt-(red)']");
    this.addtocart3 = page.locator("//button[@id='add-to-cart-sauce-labs-backpack']");
    this.cartproductscount = page.locator('//a[@aria-label="Cart, 3 items"]//span[text()="3"]');
  }

  async cartproducts() {
    await this.addtocart1.click();
    await this.addtocart2.click();
    await this.addtocart3.click();
    await this.cartproductscount.waitFor({ state: 'visible' });
    // await this.cartproductscount.isVisible();
    //await this.cartproductscount.toHaveText('3');
  }
}