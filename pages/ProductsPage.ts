import { Page, Locator } from '@playwright/test';

export class ProductsPage {
  readonly page: Page;
  readonly productsLink: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsLink = page.locator('text=Products');
  }
// navigates to the products page 
  async navigateToProducts() {
    await this.productsLink.click();
  }
}