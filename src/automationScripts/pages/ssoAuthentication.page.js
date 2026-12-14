const { expect } = require('@playwright/test');

exports.SSOAuthenticationPage = class SSOAuthenticationPage {
  constructor(page) {
    this.page = page;
    this.ssoUsernameInput = page.locator('[data-testid="sso-username-input"]');
    this.ssoPasswordInput = page.locator('[data-testid="sso-password-input"]');
    this.ssoLoginButton = page.locator('[data-testid="sso-login-button"]');
    this.authenticationToken = page.locator('[data-testid="authentication-token"]');
    this.portfolioDashboard = page.locator('[data-testid="portfolio-dashboard"]');
    this.userIdentity = page.locator('[data-testid="user-identity"]');
    this.accessDeniedMessage = page.locator('[data-testid="access-denied-message"]');
    this.authenticationError = page.locator('[data-testid="authentication-error"]');
  }

  async navigateToApplication() {
    await this.page.goto('https://portfolio.example.com');
  }

  async enterSSOCredentials(username, password) {
    await expect(this.ssoUsernameInput).toBeVisible();
    await this.ssoUsernameInput.fill(username);
    await expect(this.ssoPasswordInput).toBeVisible();
    await this.ssoPasswordInput.fill(password);
  }

  async completeSSOAuthentication() {
    await expect(this.ssoLoginButton).toBeVisible();
    await this.ssoLoginButton.click();
  }

  async verifyApplicationAccess() {
    await this.page.waitForURL(/portfolio/);
  }

  async attemptAccessWithExpiredToken() {
    await this.page.goto('https://portfolio.example.com?token=expired');
  }

  async simulateTamperedAssertion() {
    await this.page.goto('https://portfolio.example.com?assertion=tampered');
  }
};
