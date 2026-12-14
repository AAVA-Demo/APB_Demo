const { expect } = require('@playwright/test');

exports.PortfolioOptimizationPage = class PortfolioOptimizationPage {
  constructor(page) {
    this.page = page;
    this.portfolioDropdown = page.locator('[data-testid="portfolio-dropdown"]');
    this.portfolioAllocationDetails = page.locator('[data-testid="portfolio-allocation-details"]');
    this.algorithmDropdown = page.locator('[data-testid="algorithm-dropdown"]');
    this.algorithmConfigurationOptions = page.locator('[data-testid="algorithm-configuration-options"]');
    this.targetReturnInput = page.locator('[data-testid="target-return-input"]');
    this.maxRiskInput = page.locator('[data-testid="max-risk-input"]');
    this.constraintsInput = page.locator('[data-testid="constraints-input"]');
    this.parametersConfirmation = page.locator('[data-testid="parameters-confirmation"]');
    this.executeOptimizationButton = page.locator('[data-testid="execute-optimization-button"]');
    this.optimizationResults = page.locator('[data-testid="optimization-results"]');
    this.factorCheckboxes = page.locator('[data-testid="factor-checkboxes"]');
    this.optimizationRecord = page.locator('[data-testid="optimization-record"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.optimizationHistoryLink = page.locator('[data-testid="optimization-history-link"]');
    this.previousRunSelector = page.locator('[data-testid="previous-run-selector"]');
    this.reproduceButton = page.locator('[data-testid="reproduce-button"]');
    this.comparisonResults = page.locator('[data-testid="comparison-results"]');
    this.auditTrail = page.locator('[data-testid="audit-trail"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com/optimization');
  }

  async selectPortfolio(portfolioName) {
    await expect(this.portfolioDropdown).toBeVisible();
    await this.portfolioDropdown.click();
    const portfolioOption = this.page.locator(`[data-testid="portfolio-${portfolioName}"]`);
    await expect(portfolioOption).toBeVisible();
    await portfolioOption.click();
  }

  async selectOptimizationAlgorithm(algorithmName) {
    await expect(this.algorithmDropdown).toBeVisible();
    await this.algorithmDropdown.click();
    const algorithmOption = this.page.locator(`[data-testid="algorithm-${algorithmName}"]`);
    await expect(algorithmOption).toBeVisible();
    await algorithmOption.click();
  }

  async configureOptimizationParameters(targetReturn, maxRisk, constraints) {
    if (targetReturn) {
      await expect(this.targetReturnInput).toBeVisible();
      await this.targetReturnInput.fill(targetReturn);
    }
    if (maxRisk) {
      await expect(this.maxRiskInput).toBeVisible();
      await this.maxRiskInput.fill(maxRisk);
    }
    if (constraints) {
      await expect(this.constraintsInput).toBeVisible();
      await this.constraintsInput.fill(constraints);
    }
  }

  async executeOptimization() {
    await expect(this.executeOptimizationButton).toBeVisible();
    await this.executeOptimizationButton.click();
  }

  async configureFactorExposures(factors, exposures) {
    for (let i = 0; i < factors.length; i++) {
      const factorCheckbox = this.page.locator(`[data-testid="factor-${factors[i]}"]`);
      await expect(factorCheckbox).toBeVisible();
      await factorCheckbox.check();
      const exposureInput = this.page.locator(`[data-testid="exposure-${factors[i]}"]`);
      await expect(exposureInput).toBeVisible();
      await exposureInput.fill(exposures[i]);
    }
  }

  async reviewOptimizationRecord() {
    const recordButton = this.page.locator('[data-testid="view-optimization-record-button"]');
    await expect(recordButton).toBeVisible();
    await recordButton.click();
  }

  async attemptOptimization() {
    await expect(this.executeOptimizationButton).toBeVisible();
    await this.executeOptimizationButton.click();
  }

  async navigateToOptimizationHistory() {
    await expect(this.optimizationHistoryLink).toBeVisible();
    await this.optimizationHistoryLink.click();
  }

  async selectPreviousRun(runId) {
    await expect(this.previousRunSelector).toBeVisible();
    await this.previousRunSelector.click();
    const runOption = this.page.locator(`[data-testid="run-${runId}"]`);
    await expect(runOption).toBeVisible();
    await runOption.click();
  }

  async reproduceOptimizationRun() {
    await expect(this.reproduceButton).toBeVisible();
    await this.reproduceButton.click();
  }

  async compareResults() {
    const compareButton = this.page.locator('[data-testid="compare-results-button"]');
    await expect(compareButton).toBeVisible();
    await compareButton.click();
  }
};
