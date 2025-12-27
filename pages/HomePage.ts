import { Page, Locator } from '@playwright/test';

export class HomePage {
  
  readonly page: Page;
  readonly productList: Locator;
  readonly addToCartButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productList = page.locator('.product');
    this.addToCartButton = page.locator('text=Add to Cart').first();
  }
// navigate to the home page
  async goto() {
    await this.page.goto('https://sweetshop.netlify.app/');
  }
// 
  async addProductToCart() {
    await this.addToCartButton.click();
  }
}
