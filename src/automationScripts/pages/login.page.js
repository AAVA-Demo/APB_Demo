const { expect } = require('@playwright/test');
const { Logger } = require('../../utils/logger');

exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('input[name="username"], input#username');
    this.passwordInput = page.locator('input[name="password"], input#password, input[type="password"]');
    this.loginButton = page.locator('button[type="submit"], button:has-text("Login"), button:has-text("Sign In")');
    this.errorMessage = page.locator('.alert-danger, .error-message, [role="alert"]');
  }

  async navigate() {
    await this.page.goto('/');
    await this.page.waitForLoadState('networkidle');
    Logger.info('Navigated to login page');
  }

  async login(username, password) {
    await expect(this.usernameInput).toBeVisible({ timeout: 10000 });
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    Logger.info(`Filled credentials for user: ${username}`);
    await this.loginButton.click();
    await this.page.waitForLoadState('networkidle');
    Logger.info('Login button clicked');
  }

  async getErrorMessage() {
    await expect(this.errorMessage).toBeVisible({ timeout: 5000 });
    return await this.errorMessage.textContent();
  }

  async isLoginSuccessful() {
    await this.page.waitForURL(/\/dashboard|\/#\/dashboard/, { timeout: 10000 });
    return this.page.url().includes('dashboard');
  }
};
