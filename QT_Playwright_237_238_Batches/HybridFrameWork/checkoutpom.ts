import { Page,expect } from '@playwright/test';

export class CheckoutPage {

  page: Page;
  checkoutButton: any;

  constructor(page: Page) {
    this.page = page;

    this.checkoutButton = page.locator('#checkout');
  }

  async checkout() {
    await this.checkoutButton.click();
      await expect(this.page).toHaveURL('https://www.saucedemo.com/checkout-step-one.html');
  }
}