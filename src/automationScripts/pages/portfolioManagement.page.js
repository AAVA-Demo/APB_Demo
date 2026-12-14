const { expect } = require('@playwright/test');

exports.PortfolioManagementPage = class PortfolioManagementPage {
  constructor(page) {
    this.page = page;
    this.createPortfolioLink = page.locator('[data-testid="create-portfolio-link"]');
    this.portfolioCreationWorkflow = page.locator('[data-testid="portfolio-creation-workflow"]');
    this.portfolioNameInput = page.locator('[data-testid="portfolio-name-input"]');
    this.portfolioDescriptionInput = page.locator('[data-testid="portfolio-description-input"]');
    this.basicInfoConfirmation = page.locator('[data-testid="basic-info-confirmation"]');
    this.objectiveDropdown = page.locator('[data-testid="objective-dropdown"]');
    this.targetReturnInput = page.locator('[data-testid="target-return-input"]');
    this.riskToleranceDropdown = page.locator('[data-testid="risk-tolerance-dropdown"]');
    this.objectivesConfirmation = page.locator('[data-testid="objectives-confirmation"]');
    this.equitiesInput = page.locator('[data-testid="equities-input"]');
    this.bondsInput = page.locator('[data-testid="bonds-input"]');
    this.alternativesInput = page.locator('[data-testid="alternatives-input"]');
    this.cashInput = page.locator('[data-testid="cash-input"]');
    this.allocationsValidation = page.locator('[data-testid="allocations-validation"]');
    this.savePortfolioButton = page.locator('[data-testid="save-portfolio-button"]');
    this.portfolioCreationSuccess = page.locator('[data-testid="portfolio-creation-success"]');
    this.analysisModuleLink = page.locator('[data-testid="analysis-module-link"]');
    this.analysisModule = page.locator('[data-testid="analysis-module"]');
    this.portfolioSelector = page.locator('[data-testid="portfolio-selector"]');
    this.portfolioSelected = page.locator('[data-testid="portfolio-selected"]');
    this.executeAnalysisButton = page.locator('[data-testid="execute-analysis-button"]');
    this.analysisResults = page.locator('[data-testid="analysis-results"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com');
  }

  async navigateToCreatePortfolio() {
    await expect(this.createPortfolioLink).toBeVisible();
    await this.createPortfolioLink.click();
  }

  async enterBasicInformation(name, description) {
    await expect(this.portfolioNameInput).toBeVisible();
    await this.portfolioNameInput.fill(name);
    await expect(this.portfolioDescriptionInput).toBeVisible();
    await this.portfolioDescriptionInput.fill(description);
  }

  async defineInvestmentObjectives(objective, targetReturn, riskTolerance) {
    await expect(this.objectiveDropdown).toBeVisible();
    await this.objectiveDropdown.click();
    const objectiveOption = this.page.locator(`[data-testid="objective-${objective}"]`);
    await expect(objectiveOption).toBeVisible();
    await objectiveOption.click();
    await expect(this.targetReturnInput).toBeVisible();
    await this.targetReturnInput.fill(targetReturn);
    await expect(this.riskToleranceDropdown).toBeVisible();
    await this.riskToleranceDropdown.click();
    const riskOption = this.page.locator(`[data-testid="risk-${riskTolerance}"]`);
    await expect(riskOption).toBeVisible();
    await riskOption.click();
  }

  async configureInstrumentAllocations(equities, bonds, alternatives, cash) {
    await expect(this.equitiesInput).toBeVisible();
    await this.equitiesInput.fill(equities);
    await expect(this.bondsInput).toBeVisible();
    await this.bondsInput.fill(bonds);
    await expect(this.alternativesInput).toBeVisible();
    await this.alternativesInput.fill(alternatives);
    await expect(this.cashInput).toBeVisible();
    await this.cashInput.fill(cash);
  }

  async savePortfolio() {
    await expect(this.savePortfolioButton).toBeVisible();
    await this.savePortfolioButton.click();
  }

  async createPortfolio(name, equities, bonds, cash) {
    await this.navigateToCreatePortfolio();
    await this.enterBasicInformation(name, 'Test portfolio');
    await this.configureInstrumentAllocations(equities, bonds, '0', cash);
    await this.savePortfolio();
  }

  async navigateToAnalysisModule() {
    await expect(this.analysisModuleLink).toBeVisible();
    await this.analysisModuleLink.click();
  }

  async selectPortfolioForAnalysis(portfolioName) {
    await expect(this.portfolioSelector).toBeVisible();
    await this.portfolioSelector.click();
    const portfolioOption = this.page.locator(`[data-testid="portfolio-option-${portfolioName}"]`);
    await expect(portfolioOption).toBeVisible();
    await portfolioOption.click();
  }

  async executeAnalysisOperations() {
    await expect(this.executeAnalysisButton).toBeVisible();
    await this.executeAnalysisButton.click();
  }

  async configureInvalidAllocations(equities, bonds, alternatives) {
    await expect(this.equitiesInput).toBeVisible();
    await this.equitiesInput.fill(equities);
    await expect(this.bondsInput).toBeVisible();
    await this.bondsInput.fill(bonds);
    await expect(this.alternativesInput).toBeVisible();
    await this.alternativesInput.fill(alternatives);
  }

  async attemptSavePortfolio() {
    await expect(this.savePortfolioButton).toBeVisible();
    await this.savePortfolioButton.click();
  }

  async enterPortfolioWithConstraintViolation(name, equities, bonds) {
    await this.enterBasicInformation(name, 'Test portfolio');
    await this.configureInstrumentAllocations(equities, bonds, '0', '0');
  }
};
