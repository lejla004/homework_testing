import { test, expect } from '@playwright/test';

test.describe('TC04 - Signup with empty required fields', () => {
  test('Error shown when required fields are empty', async ({ page }) => {
    await page.goto('https://sweetshop.netlify.app/signup');
    await page.click('button[type="submit"]');

    await expect(page.locator('text=required')).toBeVisible();
  });
});