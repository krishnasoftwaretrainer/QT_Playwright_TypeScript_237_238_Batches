import { Page, Locator } from '@playwright/test';

export class SortProductsPage {

  page: Page;
  sortdropdown: Locator;

  constructor(page: Page) {
    this.page = page;

    this.sortdropdown = page.locator('//select[@data-test="product-sort-container"]');
  
  }

async sortProducts() {
await this.sortdropdown.focus();
await this.sortdropdown.selectOption('lohi'); //Value

  }
}
