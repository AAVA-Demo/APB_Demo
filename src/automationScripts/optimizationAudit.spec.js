const { test, expect } = require('@playwright/test');
const { PortfolioOptimizationPage } = require('./pages/portfolioOptimization.page');
const { Logger } = require('../utils/logger');

test.describe('Optimization Audit and Reproducibility Tests', () => {

  test('TC-8404: Reproduce previous optimization run', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8404: Testing optimization reproducibility');
    
    await optimizationPage.navigate();
    await expect(page).toHaveURL(/optimization/);
    logger.info('Application loaded successfully');
    
    await optimizationPage.selectPortfolio('REPRODUCIBILITY_TEST');
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance');
    await optimizationPage.configureOptimizationParameters('9%', '', '');
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('Initial optimization completed and results stored');
    
    await optimizationPage.navigateToOptimizationHistory();
    await optimizationPage.selectPreviousRun('OPT_RUN_001');
    await expect(optimizationPage.optimizationRecord).toBeVisible();
    logger.info('Previous optimization run details displayed');
    
    await optimizationPage.reproduceOptimizationRun();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('Reproduction executed using stored inputs');
    
    await optimizationPage.compareResults();
    await expect(optimizationPage.comparisonResults).toBeVisible();
    await expect(optimizationPage.comparisonResults).toContainText('Identical allocations');
    await expect(optimizationPage.comparisonResults).toContainText('Identical metrics');
    await expect(optimizationPage.auditTrail).toBeVisible();
    logger.info('Reproduction produced identical results, both runs logged');
  });

  test('TC-8405: Verify complete audit trail for optimization runs', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8405: Verifying optimization audit trail');
    
    await optimizationPage.navigate();
    
    await optimizationPage.selectPortfolio('AUDIT_TEST_PORTFOLIO');
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance');
    await optimizationPage.configureOptimizationParameters('8%', '12%', '');
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('First optimization run completed');
    
    await optimizationPage.selectOptimizationAlgorithm('Multi-Factor Optimization');
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('Second optimization run completed');
    
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance');
    await optimizationPage.configureOptimizationParameters('10%', '15%', '');
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('Third optimization run completed');
    
    await optimizationPage.navigateToOptimizationHistory();
    await expect(optimizationPage.auditTrail).toBeVisible();
    await expect(optimizationPage.auditTrail).toContainText('Run ID');
    await expect(optimizationPage.auditTrail).toContainText('User ID');
    await expect(optimizationPage.auditTrail).toContainText('Timestamp');
    await expect(optimizationPage.auditTrail).toContainText('Portfolio ID');
    await expect(optimizationPage.auditTrail).toContainText('Algorithm Type');
    await expect(optimizationPage.auditTrail).toContainText('Input Parameters');
    await expect(optimizationPage.auditTrail).toContainText('Constraints');
    await expect(optimizationPage.auditTrail).toContainText('Optimization Results');
    await expect(optimizationPage.auditTrail).toContainText('Execution Time');
    await expect(optimizationPage.auditTrail).toContainText('Status');
    logger.info('All optimization runs stored with complete audit records');
  });

  test('TC-8406: Handle corrupted stored optimization data', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8406: Testing corrupted data detection');
    
    await optimizationPage.navigate();
    
    await optimizationPage.navigateToOptimizationHistory();
    await expect(optimizationPage.auditTrail).toBeVisible();
    logger.info('Optimization history displayed');
    
    await optimizationPage.selectPreviousRun('OPT_RUN_CORRUPTED');
    logger.info('Selected run with corrupted data');
    
    await optimizationPage.reproduceOptimizationRun();
    await expect(optimizationPage.errorMessage).toBeVisible();
    await expect(optimizationPage.errorMessage).toContainText('Optimization reproduction failed');
    await expect(optimizationPage.errorMessage).toContainText('Stored input data integrity check failed');
    await expect(optimizationPage.errorMessage).toContainText('Data may have been modified or corrupted');
    await expect(optimizationPage.errorMessage).toContainText('Run ID: OPT_RUN_CORRUPTED');
    await expect(optimizationPage.errorMessage).toContainText('Original run cannot be reproduced');
    logger.info('System detected corrupted data and prevented reproduction');
  });

});
