const { expect } = require('@playwright/test');
const config = require('../../data/config.json');
const logger = require('../../utils/logger');

exports.LoginPage = class LoginPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('#username');
    this.passwordInput = page.locator('#password');
    this.loginButton = page.locator('button[type="submit"]');
    this.errorMessage = page.locator('.error-message');
    this.authTokenStorage = null;
  }

  async navigate() {
    await this.page.goto(config.baseUrl + '/login');
    await expect(this.page).toHaveURL(/\/login/);
    logger.info('Navigated to login page');
  }

  async login(username, password) {
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    logger.info(`Entered username: ${username}`);
    
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    logger.info('Entered password');
    
    await expect(this.loginButton).toBeEnabled();
    await this.loginButton.click();
    logger.info('Clicked login button');
    
    await this.page.waitForLoadState('networkidle');
    this.authTokenStorage = await this.page.evaluate(() => localStorage.getItem('authToken'));
  }

  getAuthToken() {
    return this.authTokenStorage;
  }

  async getErrorMessage() {
    await expect(this.errorMessage).toBeVisible();
    return await this.errorMessage.textContent();
  }

  async isLoggedIn() {
    const token = await this.page.evaluate(() => localStorage.getItem('authToken'));
    return token !== null && token !== '';
  }
};