const { expect } = require('@playwright/test');

exports.ConsolidatedPortfolioPage = class ConsolidatedPortfolioPage {
  constructor(page) {
    this.page = page;
    this.consolidatedDashboardLink = page.locator('[data-testid="consolidated-dashboard-link"]');
    this.consolidatedDashboard = page.locator('[data-testid="consolidated-dashboard"]');
    this.dataAggregationProgress = page.locator('[data-testid="data-aggregation-progress"]');
    this.aggregatedMetrics = page.locator('[data-testid="aggregated-metrics"]');
    this.dataFreshnessIndicators = page.locator('[data-testid="data-freshness-indicators"]');
    this.consolidatedView = page.locator('[data-testid="consolidated-view"]');
    this.performanceMetrics = page.locator('[data-testid="performance-metrics"]');
    this.riskMetrics = page.locator('[data-testid="risk-metrics"]');
    this.validationResults = page.locator('[data-testid="validation-results"]');
    this.partialViewIndicator = page.locator('[data-testid="partial-view-indicator"]');
    this.warningMessage = page.locator('[data-testid="warning-message"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com');
  }

  async navigateToConsolidatedDashboard() {
    await expect(this.consolidatedDashboardLink).toBeVisible();
    await this.consolidatedDashboardLink.click();
  }

  async viewAggregatedMetrics() {
    const viewMetricsButton = this.page.locator('[data-testid="view-aggregated-metrics-button"]');
    await expect(viewMetricsButton).toBeVisible();
    await viewMetricsButton.click();
  }

  async verifyDataFreshness() {
    const freshnessButton = this.page.locator('[data-testid="verify-freshness-button"]');
    await expect(freshnessButton).toBeVisible();
    await freshnessButton.click();
  }

  async openConsolidatedView(portfolioId) {
    const portfolioSelector = this.page.locator(`[data-testid="portfolio-${portfolioId}"]`);
    await expect(portfolioSelector).toBeVisible();
    await portfolioSelector.click();
    const viewButton = this.page.locator('[data-testid="open-consolidated-view-button"]');
    await expect(viewButton).toBeVisible();
    await viewButton.click();
  }

  async reviewPerformanceMetrics(sources) {
    const reviewButton = this.page.locator('[data-testid="review-performance-button"]');
    await expect(reviewButton).toBeVisible();
    await reviewButton.click();
  }

  async reviewRiskMetrics(sources) {
    const reviewButton = this.page.locator('[data-testid="review-risk-button"]');
    await expect(reviewButton).toBeVisible();
    await reviewButton.click();
  }

  async validateConsolidatedViewAccuracy() {
    const validateButton = this.page.locator('[data-testid="validate-consolidated-view-button"]');
    await expect(validateButton).toBeVisible();
    await validateButton.click();
  }

  async simulateSourceUnavailability(sources) {
    const simulateButton = this.page.locator('[data-testid="simulate-unavailability-button"]');
    await expect(simulateButton).toBeVisible();
    await simulateButton.click();
    for (const source of sources) {
      const sourceCheckbox = this.page.locator(`[data-testid="unavailable-source-${source}"]`);
      await expect(sourceCheckbox).toBeVisible();
      await sourceCheckbox.check();
    }
    const confirmButton = this.page.locator('[data-testid="confirm-simulation-button"]');
    await expect(confirmButton).toBeVisible();
    await confirmButton.click();
  }

  async verifyPartialView(availableSources) {
    const partialViewButton = this.page.locator('[data-testid="verify-partial-view-button"]');
    await expect(partialViewButton).toBeVisible();
    await partialViewButton.click();
  }

  async verifyMissingSourceWarning() {
    await expect(this.warningMessage).toBeVisible();
  }
};
