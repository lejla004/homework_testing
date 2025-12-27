import { test, expect } from '@playwright/test';
// This test verifies that a user can
//  remove a product 
// from the cart
test.describe('TC11 - Remove product from cart', () => {
  test('User can remove product from cart', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    await page.click('text=Add to Cart');
    await page.click('text=Cart');
    await page.click('text=Remove');

    await expect(page.locator('.cart-count')).toHaveText('0');
  });
});