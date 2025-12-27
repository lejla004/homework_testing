import { test, expect } from '@playwright/test';

test.describe('TC05 - Product list display', () => {
  test('Products are visible on home page', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/');
    await expect(page.locator('.product')).toBeVisible();
  });
});