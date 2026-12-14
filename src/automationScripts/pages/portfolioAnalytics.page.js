const { expect } = require('@playwright/test');

exports.PortfolioAnalyticsPage = class PortfolioAnalyticsPage {
  constructor(page) {
    this.page = page;
    this.portfolioDropdown = page.locator('[data-testid="portfolio-dropdown"]');
    this.portfolioBasicInfo = page.locator('[data-testid="portfolio-basic-info"]');
    this.requestAnalyticsButton = page.locator('[data-testid="request-analytics-button"]');
    this.analyticsResults = page.locator('[data-testid="analytics-results"]');
    this.summaryAnalytics = page.locator('[data-testid="summary-analytics"]');
    this.sectorExposureLink = page.locator('[data-testid="sector-exposure-link"]');
    this.detailedSectorMetrics = page.locator('[data-testid="detailed-sector-metrics"]');
    this.riskContributionLink = page.locator('[data-testid="risk-contribution-link"]');
    this.riskContributionDetails = page.locator('[data-testid="risk-contribution-details"]');
    this.performanceAttributionLink = page.locator('[data-testid="performance-attribution-link"]');
    this.performanceAttributionDetails = page.locator('[data-testid="performance-attribution-details"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com/analytics');
  }

  async loadPortfolio(portfolioName) {
    await expect(this.portfolioDropdown).toBeVisible();
    await this.portfolioDropdown.click();
    const portfolioOption = this.page.locator(`[data-testid="portfolio-${portfolioName}"]`);
    await expect(portfolioOption).toBeVisible();
    await portfolioOption.click();
  }

  async requestComprehensiveAnalytics() {
    await expect(this.requestAnalyticsButton).toBeVisible();
    await this.requestAnalyticsButton.click();
  }

  async drillDownSectorExposure(sector) {
    await expect(this.sectorExposureLink).toBeVisible();
    await this.sectorExposureLink.click();
    const sectorLink = this.page.locator(`[data-testid="sector-${sector}"]`);
    await expect(sectorLink).toBeVisible();
    await sectorLink.click();
  }

  async drillDownRiskContribution() {
    await expect(this.riskContributionLink).toBeVisible();
    await this.riskContributionLink.click();
  }

  async drillDownPerformanceAttribution() {
    await expect(this.performanceAttributionLink).toBeVisible();
    await this.performanceAttributionLink.click();
  }

  async selectPortfolioWithIncompleteData(portfolioName) {
    await this.loadPortfolio(portfolioName);
  }

  async requestAnalytics() {
    await expect(this.requestAnalyticsButton).toBeVisible();
    await this.requestAnalyticsButton.click();
  }
};
