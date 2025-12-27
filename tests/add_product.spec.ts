import { test, expect } from '@playwright/test';
// This test verifies that a 
// product can be added to the 
// shopping cart

test.describe('TC06 - Add product to cart', () => {
  test('User can add product to cart', async ({ page }) => {
    // navigates to home page 
    await page.goto('https://sweetshop.netlify.app/');
   // navigates to add to cart button 
    await page.click('text=Add to Cart');
   // verifies cart count updates
    await expect(page.locator('.cart-count')).toBeVisible();
  });
});
