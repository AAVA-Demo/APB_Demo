const { test, expect } = require('@playwright/test');
const { PortfolioAnalyticsPage } = require('./pages/portfolioAnalytics.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Analytics Performance Tests', () => {

  test('TC-8401: Verify analytics response time within latency threshold', async ({ page }) => {
    const logger = new Logger();
    const analyticsPage = new PortfolioAnalyticsPage(page);
    
    logger.info('Test Case 8401: Testing analytics response time');
    
    await analyticsPage.navigate();
    await expect(page).toHaveURL(/analytics/);
    logger.info('Application loaded successfully');
    
    await analyticsPage.loadPortfolio('INTERACTIVE_PORTFOLIO_001');
    await expect(analyticsPage.portfolioBasicInfo).toBeVisible();
    logger.info('Portfolio loaded');
    
    const startTime = Date.now();
    await analyticsPage.requestComprehensiveAnalytics();
    await expect(analyticsPage.analyticsResults).toBeVisible();
    const endTime = Date.now();
    const responseTime = (endTime - startTime) / 1000;
    
    logger.info(`Analytics response time: ${responseTime} seconds`);
    expect(responseTime).toBeLessThan(3);
    
    await expect(analyticsPage.analyticsResults).toContainText('Risk Metrics');
    await expect(analyticsPage.analyticsResults).toContainText('Performance Attribution');
    await expect(analyticsPage.analyticsResults).toContainText('Sector Exposure');
    await expect(analyticsPage.analyticsResults).toContainText('Factor Exposure');
    logger.info('Analytics returned within latency threshold');
  });

  test('TC-8402: Drill down into detailed analytics without timeout', async ({ page }) => {
    const logger = new Logger();
    const analyticsPage = new PortfolioAnalyticsPage(page);
    
    logger.info('Test Case 8402: Testing drill-down performance');
    
    await analyticsPage.navigate();
    
    await analyticsPage.loadPortfolio('LARGE_PORTFOLIO_500_ASSETS');
    await expect(analyticsPage.summaryAnalytics).toBeVisible();
    logger.info('Summary analytics displayed');
    
    await analyticsPage.drillDownSectorExposure('Technology');
    await expect(analyticsPage.detailedSectorMetrics).toBeVisible();
    logger.info('Sector exposure details loaded without timeout');
    
    await analyticsPage.drillDownRiskContribution();
    await expect(analyticsPage.riskContributionDetails).toBeVisible();
    logger.info('Risk contribution details loaded without degradation');
    
    await analyticsPage.drillDownPerformanceAttribution();
    await expect(analyticsPage.performanceAttributionDetails).toBeVisible();
    logger.info('Performance attribution details loaded successfully');
  });

  test('TC-8403: Handle analytics request with incomplete market data', async ({ page }) => {
    const logger = new Logger();
    const analyticsPage = new PortfolioAnalyticsPage(page);
    
    logger.info('Test Case 8403: Testing incomplete data handling');
    
    await analyticsPage.navigate();
    
    await analyticsPage.selectPortfolioWithIncompleteData('INCOMPLETE_DATA_PORTFOLIO');
    await expect(analyticsPage.portfolioBasicInfo).toBeVisible();
    logger.info('Portfolio with incomplete data selected');
    
    await analyticsPage.requestAnalytics();
    await expect(analyticsPage.errorMessage).toBeVisible();
    await expect(analyticsPage.errorMessage).toContainText('Analytics calculation incomplete');
    await expect(analyticsPage.errorMessage).toContainText('Missing market data');
    await expect(analyticsPage.errorMessage).toContainText('Pricing data unavailable for 10 assets (20% of portfolio)');
    await expect(analyticsPage.errorMessage).toContainText('Risk metrics unavailable for 5 assets');
    await expect(analyticsPage.errorMessage).toContainText('Please update market data to generate complete analytics');
    logger.info('System returned appropriate error for incomplete data');
  });

});
