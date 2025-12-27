import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('TC01 - Valid Login', () => {
  test('User logs in with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('test@email.com', 'password123');

    await expect(page).toHaveURL(/home/);
  });
});