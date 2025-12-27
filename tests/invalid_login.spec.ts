import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
// This test verifies system
//  behavior when invalid login 
// credentials are used
test.describe('TC02 - Invalid user login', () => {
  test('Error shown for invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    // navigates to login page
    await loginPage.gotoLogin();
    // enter invalid credentials
    await loginPage.login('wrong@email.com', 'wrongpass');
    
    // it verifies if error message appears
    await expect(loginPage.errorMessage).toBeVisible();
  });
});