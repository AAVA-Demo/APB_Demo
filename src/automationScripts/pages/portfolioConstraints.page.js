const { expect } = require('@playwright/test');

exports.PortfolioConstraintsPage = class PortfolioConstraintsPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.adminPrivileges = page.locator('[data-testid="admin-privileges"]');
    this.constraintsManagementLink = page.locator('[data-testid="constraints-management-link"]');
    this.constraintsManagementInterface = page.locator('[data-testid="constraints-management-interface"]');
    this.strategyDropdown = page.locator('[data-testid="strategy-dropdown"]');
    this.constraintConfigurationOptions = page.locator('[data-testid="constraint-configuration-options"]');
    this.maxEquityInput = page.locator('[data-testid="max-equity-input"]');
    this.minCashInput = page.locator('[data-testid="min-cash-input"]');
    this.maxSingleAssetInput = page.locator('[data-testid="max-single-asset-input"]');
    this.maxSectorConcentrationInput = page.locator('[data-testid="max-sector-concentration-input"]');
    this.constraintsValidation = page.locator('[data-testid="constraints-validation"]');
    this.saveConstraintsButton = page.locator('[data-testid="save-constraints-button"]');
    this.constraintsSaveSuccess = page.locator('[data-testid="constraints-save-success"]');
    this.portfolioDetails = page.locator('[data-testid="portfolio-details"]');
    this.applicableConstraints = page.locator('[data-testid="applicable-constraints"]');
    this.equityAllocationInput = page.locator('[data-testid="equity-allocation-input"]');
    this.saveModificationButton = page.locator('[data-testid="save-modification-button"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.singleAssetInput = page.locator('[data-testid="single-asset-input"]');
    this.portfolioRiskInput = page.locator('[data-testid="portfolio-risk-input"]');
  }

  async navigateAsAdmin(username, password) {
    await this.page.goto('https://portfolio.example.com/admin');
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async navigateToConstraintsManagement() {
    await expect(this.constraintsManagementLink).toBeVisible();
    await this.constraintsManagementLink.click();
  }

  async selectStrategy(strategyName) {
    await expect(this.strategyDropdown).toBeVisible();
    await this.strategyDropdown.click();
    const strategyOption = this.page.locator(`[data-testid="strategy-${strategyName}"]`);
    await expect(strategyOption).toBeVisible();
    await strategyOption.click();
  }

  async defineConstraints(maxEquity, minCash, maxSingleAsset, maxSectorConcentration) {
    await expect(this.maxEquityInput).toBeVisible();
    await this.maxEquityInput.fill(maxEquity);
    await expect(this.minCashInput).toBeVisible();
    await this.minCashInput.fill(minCash);
    await expect(this.maxSingleAssetInput).toBeVisible();
    await this.maxSingleAssetInput.fill(maxSingleAsset);
    await expect(this.maxSectorConcentrationInput).toBeVisible();
    await this.maxSectorConcentrationInput.fill(maxSectorConcentration);
  }

  async saveConstraints() {
    await expect(this.saveConstraintsButton).toBeVisible();
    await this.saveConstraintsButton.click();
  }

  async openPortfolioWithConstraints(portfolioId) {
    const portfolioLink = this.page.locator(`[data-testid="portfolio-${portfolioId}"]`);
    await expect(portfolioLink).toBeVisible();
    await portfolioLink.click();
  }

  async attemptConstraintViolatingModification(equityAllocation) {
    await expect(this.equityAllocationInput).toBeVisible();
    await this.equityAllocationInput.clear();
    await this.equityAllocationInput.fill(equityAllocation);
  }

  async attemptSaveModification() {
    await expect(this.saveModificationButton).toBeVisible();
    await this.saveModificationButton.click();
  }

  async selectStrategyWithConstraints(strategyName) {
    await this.selectStrategy(strategyName);
  }

  async configurePortfolioExceedingBoundaries(singleAssetAllocation, portfolioRisk) {
    await expect(this.singleAssetInput).toBeVisible();
    await this.singleAssetInput.fill(singleAssetAllocation);
    await expect(this.portfolioRiskInput).toBeVisible();
    await this.portfolioRiskInput.fill(portfolioRisk);
  }
};
