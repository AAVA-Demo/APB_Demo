const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger');

exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;

    // Locators
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.loginForm = page.locator('form#loginForm');
    this.dashboardRoot = page.locator('#dashboard-root');
  }

  async assertLoginPageLoaded() {
    logger.info('Asserting login page is displayed');
    await expect(this.loginForm).toBeVisible();
    await expect(this.usernameInput).toBeVisible();
    await expect(this.passwordInput).toBeVisible();
    await expect(this.loginButton).toBeVisible();
  }

  async assertLoginPageOrDashboardLoaded() {
    logger.info('Asserting either login page or dashboard is displayed depending on app design');
    const loginVisible = await this.loginForm.isVisible().catch(() => false);
    if (!loginVisible) {
      await expect(this.dashboardRoot).toBeVisible();
    } else {
      await this.assertLoginPageLoaded();
    }
  }

  async login(username, password) {
    logger.info(`Logging in with user: ${username}`);
    await this.assertLoginPageLoaded();
    await expect(this.usernameInput).toBeEditable();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeEditable();
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeEnabled();
    await this.loginButton.click();
  }
};
