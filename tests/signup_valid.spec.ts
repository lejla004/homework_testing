import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
// This test verifies that a new user can sign up with valid details
test.describe('TC03 - Signup with valid data', () => {
  test('User can sign up with valid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.gotoSignup();
    await loginPage.submitForm('newuser@email.com', 'Password@123');

    await expect(page).toHaveURL(/login|home/);
  });
});
