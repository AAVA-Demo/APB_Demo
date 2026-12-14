const { expect } = require('@playwright/test');

exports.ScenarioAnalysisPage = class ScenarioAnalysisPage {
  constructor(page) {
    this.page = page;
    this.portfolioDropdown = page.locator('[data-testid="portfolio-dropdown"]');
    this.portfolioMetrics = page.locator('[data-testid="portfolio-metrics"]');
    this.scenarioSelector = page.locator('[data-testid="scenario-selector"]');
    this.executeAnalysisButton = page.locator('[data-testid="execute-analysis-button"]');
    this.scenarioAnalysisResults = page.locator('[data-testid="scenario-analysis-results"]');
    this.analysisReport = page.locator('[data-testid="analysis-report"]');
    this.scenarioMetrics = page.locator('[data-testid="scenario-metrics"]');
    this.validationResults = page.locator('[data-testid="validation-results"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.customScenarioInput = page.locator('[data-testid="custom-scenario-input"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com/analysis');
  }

  async selectPortfolio(portfolioName) {
    await expect(this.portfolioDropdown).toBeVisible();
    await this.portfolioDropdown.click();
    const portfolioOption = this.page.locator(`[data-testid="portfolio-${portfolioName}"]`);
    await expect(portfolioOption).toBeVisible();
    await portfolioOption.click();
  }

  async selectMarketScenarios(scenarios) {
    await expect(this.scenarioSelector).toBeVisible();
    await this.scenarioSelector.click();
    for (const scenario of scenarios) {
      const scenarioCheckbox = this.page.locator(`[data-testid="scenario-${scenario}"]`);
      await expect(scenarioCheckbox).toBeVisible();
      await scenarioCheckbox.check();
    }
  }

  async executeScenarioAnalysis() {
    await expect(this.executeAnalysisButton).toBeVisible();
    await this.executeAnalysisButton.click();
  }

  async reviewAnalysisReport() {
    const reportButton = this.page.locator('[data-testid="view-analysis-report-button"]');
    await expect(reportButton).toBeVisible();
    await reportButton.click();
  }

  async executeScenarioAnalysisWithMultipleConditions(scenarios) {
    await this.selectMarketScenarios(scenarios);
    await this.executeScenarioAnalysis();
  }

  async reviewCalculatedMetrics() {
    const metricsButton = this.page.locator('[data-testid="view-scenario-metrics-button"]');
    await expect(metricsButton).toBeVisible();
    await metricsButton.click();
  }

  async validateResultsAccuracy() {
    const validateButton = this.page.locator('[data-testid="validate-results-button"]');
    await expect(validateButton).toBeVisible();
    await validateButton.click();
  }

  async configureInvalidScenario(scenarioName) {
    await expect(this.customScenarioInput).toBeVisible();
    await this.customScenarioInput.fill(scenarioName);
    const configureButton = this.page.locator('[data-testid="configure-scenario-button"]');
    await expect(configureButton).toBeVisible();
    await configureButton.click();
  }

  async attemptScenarioAnalysis() {
    await expect(this.executeAnalysisButton).toBeVisible();
    await this.executeAnalysisButton.click();
  }
};
