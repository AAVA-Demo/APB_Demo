const { test, expect } = require('@playwright/test');
const { ConsolidatedPortfolioPage } = require('./pages/consolidatedPortfolio.page');
const { Logger } = require('../utils/logger');

test.describe('Consolidated Portfolio View Tests', () => {

  test('TC-8381: View aggregated metrics from multiple sources', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new ConsolidatedPortfolioPage(page);
    
    logger.info('Test Case 8381: Viewing consolidated portfolio dashboard');
    
    await portfolioPage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded successfully');
    
    await portfolioPage.navigateToConsolidatedDashboard();
    await expect(portfolioPage.consolidatedDashboard).toBeVisible();
    await expect(portfolioPage.dataAggregationProgress).toBeVisible();
    logger.info('Consolidated dashboard loading with data aggregation');
    
    await portfolioPage.viewAggregatedMetrics();
    await expect(portfolioPage.aggregatedMetrics).toBeVisible();
    await expect(portfolioPage.aggregatedMetrics).toContainText('Risk_System');
    await expect(portfolioPage.aggregatedMetrics).toContainText('Performance_System');
    await expect(portfolioPage.aggregatedMetrics).toContainText('Compliance_System');
    await expect(portfolioPage.aggregatedMetrics).toContainText('Trading_System');
    logger.info('Dashboard displays aggregated metrics from all sources');
    
    await portfolioPage.verifyDataFreshness();
    await expect(portfolioPage.dataFreshnessIndicators).toBeVisible();
    await expect(portfolioPage.dataFreshnessIndicators).toContainText('last update');
    logger.info('Data freshness indicators confirm latest data');
  });

  test('TC-8382: Validate consolidated view accuracy', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new ConsolidatedPortfolioPage(page);
    
    logger.info('Test Case 8382: Validating consolidated view accuracy');
    
    await portfolioPage.navigate();
    
    await portfolioPage.openConsolidatedView('TEST_PORTFOLIO_001');
    await expect(portfolioPage.consolidatedView).toBeVisible();
    logger.info('Consolidated view loaded for portfolio');
    
    await portfolioPage.reviewPerformanceMetrics(['Performance_System', 'Trading_System']);
    await expect(portfolioPage.performanceMetrics).toBeVisible();
    await expect(portfolioPage.performanceMetrics).not.toContainText('duplicate');
    logger.info('Performance data combined without duplication');
    
    await portfolioPage.reviewRiskMetrics(['Risk_System', 'Compliance_System']);
    await expect(portfolioPage.riskMetrics).toBeVisible();
    await expect(portfolioPage.riskMetrics).not.toContainText('conflict');
    logger.info('Risk data combined without conflicts');
    
    await portfolioPage.validateConsolidatedViewAccuracy();
    await expect(portfolioPage.validationResults).toBeVisible();
    await expect(portfolioPage.validationResults).toContainText('No duplicate records');
    await expect(portfolioPage.validationResults).toContainText('Consistent data values');
    await expect(portfolioPage.validationResults).toContainText('Proper data reconciliation');
    logger.info('Consolidated view accurately combines data without duplication or conflicts');
  });

  test('TC-8383: Handle unavailable upstream sources', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new ConsolidatedPortfolioPage(page);
    
    logger.info('Test Case 8383: Testing unavailable source handling');
    
    await portfolioPage.navigate();
    
    await portfolioPage.simulateSourceUnavailability(['Risk_System', 'Compliance_System']);
    logger.info('Simulated unavailability of Risk and Compliance systems');
    
    await portfolioPage.navigateToConsolidatedDashboard();
    await expect(portfolioPage.consolidatedDashboard).toBeVisible();
    logger.info('Dashboard loads with available sources only');
    
    await portfolioPage.verifyPartialView(['Performance_System', 'Trading_System']);
    await expect(portfolioPage.partialViewIndicator).toBeVisible();
    await expect(portfolioPage.aggregatedMetrics).toContainText('Performance_System');
    await expect(portfolioPage.aggregatedMetrics).toContainText('Trading_System');
    logger.info('Partial consolidated view displayed with available sources');
    
    await portfolioPage.verifyMissingSourceWarning();
    await expect(portfolioPage.warningMessage).toBeVisible();
    await expect(portfolioPage.warningMessage).toContainText('Risk and Compliance data currently unavailable');
    await expect(portfolioPage.warningMessage).toContainText('Displaying partial view with Performance and Trading data only');
    logger.info('Warning message indicates unavailable sources');
  });

});
