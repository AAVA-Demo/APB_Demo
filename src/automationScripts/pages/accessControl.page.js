const { expect } = require('@playwright/test');

exports.AccessControlPage = class AccessControlPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.userProfile = page.locator('[data-testid="user-profile"]');
    this.sensitiveReportsLink = page.locator('[data-testid="sensitive-reports-link"]');
    this.sensitiveReportsSection = page.locator('[data-testid="sensitive-reports-section"]');
    this.accessDeniedError = page.locator('[data-testid="access-denied-error"]');
    this.reportContent = page.locator('[data-testid="report-content"]');
    this.exportButton = page.locator('[data-testid="export-button"]');
    this.exportSuccess = page.locator('[data-testid="export-success"]');
    this.auditLog = page.locator('[data-testid="audit-log"]');
    this.portfolioListLink = page.locator('[data-testid="portfolio-list-link"]');
    this.portfolioDetails = page.locator('[data-testid="portfolio-details"]');
  }

  async navigateToReporting() {
    await this.page.goto('https://portfolio.example.com/reporting');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com');
  }

  async login(username, password) {
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async navigateToSensitiveReports() {
    await expect(this.sensitiveReportsLink).toBeVisible();
    await this.sensitiveReportsLink.click();
  }

  async attemptAccessToReport(reportName) {
    const reportLink = this.page.locator(`[data-testid="report-${reportName}"]`);
    await expect(reportLink).toBeVisible();
    await reportLink.click();
  }

  async accessSensitiveReport(reportName) {
    const reportLink = this.page.locator(`[data-testid="report-${reportName}"]`);
    await expect(reportLink).toBeVisible();
    await reportLink.click();
  }

  async exportReport(format) {
    await expect(this.exportButton).toBeVisible();
    await this.exportButton.click();
    const formatOption = this.page.locator(`[data-testid="export-format-${format}"]`);
    await expect(formatOption).toBeVisible();
    await formatOption.click();
  }

  async verifyAuditTrail(username, reportName) {
    const auditButton = this.page.locator('[data-testid="view-audit-trail-button"]');
    await expect(auditButton).toBeVisible();
    await auditButton.click();
  }

  async reviewAuditLog() {
    const auditButton = this.page.locator('[data-testid="view-audit-log-button"]');
    await expect(auditButton).toBeVisible();
    await auditButton.click();
  }

  async navigateToPortfolioList() {
    await expect(this.portfolioListLink).toBeVisible();
    await this.portfolioListLink.click();
  }

  async attemptAccessToPortfolio(portfolioId) {
    const portfolioLink = this.page.locator(`[data-testid="portfolio-${portfolioId}"]`);
    await expect(portfolioLink).toBeVisible();
    await portfolioLink.click();
  }

  async accessPortfolio(portfolioId) {
    const portfolioLink = this.page.locator(`[data-testid="portfolio-${portfolioId}"]`);
    await expect(portfolioLink).toBeVisible();
    await portfolioLink.click();
  }
};
