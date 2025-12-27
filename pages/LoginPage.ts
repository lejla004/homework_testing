import { Page, Locator } from '@playwright/test';

export class LoginPage {

  // declaring variables
  // we use readonly( once the value is assigned, it cannot be changed)
  readonly page: Page;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;
  readonly errorMessage: Locator;

  constructor(page: Page) {
    // defining locators
    this.page = page;
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('text=Invalid');
  }

  // async goto() 
  // navigates to the login page
  async goto() {
    await this.page.goto('https://sweetshop.netlify.app/login');
  // await - it waits until action is finished
  }

  async gotoLogin() {
    await this.page.goto('https://sweetshop.netlify.app/login');
  }
// navigates to the signup page 
  async gotoSignup() {
    await this.page.goto('https://sweetshop.netlify.app/signup');
  }
// login method
  async login(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
// submitForm method 
  async submitForm(email: string, password: string) {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.submitButton.click();
  }
}