import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductsPage } from '../pages/ProductsPage';

test.describe('TC08 - Navigation menu', () => {
  test('User navigates to Products page', async ({ page }) => {
    const homePage = new HomePage(page);
    const productsPage = new ProductsPage(page);
    
    await homePage.goto();
    await productsPage.navigateToProducts();

    await expect(page).toHaveURL(/products/);
  });
});