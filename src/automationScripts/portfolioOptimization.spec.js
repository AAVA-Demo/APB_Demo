const { test, expect } = require('@playwright/test');
const { PortfolioOptimizationPage } = require('./pages/portfolioOptimization.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Optimization Tests', () => {

  test('TC-8391: Execute mean-variance optimization', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8391: Executing mean-variance optimization');
    
    await optimizationPage.navigate();
    await expect(page).toHaveURL(/optimization/);
    logger.info('Application loaded successfully');
    
    await optimizationPage.selectPortfolio('TEST_PORTFOLIO_001');
    await expect(optimizationPage.portfolioAllocationDetails).toBeVisible();
    logger.info('Portfolio loaded with current allocation');
    
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance Optimization');
    await expect(optimizationPage.algorithmConfigurationOptions).toBeVisible();
    logger.info('Algorithm selected');
    
    await optimizationPage.configureOptimizationParameters('10%', '15%', 'Min Cash 5%, Max Single Asset 40%');
    await expect(optimizationPage.parametersConfirmation).toBeVisible();
    logger.info('Parameters configured');
    
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    await expect(optimizationPage.optimizationResults).toContainText('Optimized Allocation');
    await expect(optimizationPage.optimizationResults).toContainText('Expected Return');
    await expect(optimizationPage.optimizationResults).toContainText('Risk');
    await expect(optimizationPage.optimizationResults).toContainText('Sharpe Ratio');
    logger.info('Optimization executed with improved risk-return profile');
  });

  test('TC-8392: Execute factor-based optimization', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8392: Executing factor-based optimization');
    
    await optimizationPage.navigate();
    
    await optimizationPage.selectPortfolio('MULTI_FACTOR_PORTFOLIO');
    await expect(optimizationPage.portfolioAllocationDetails).toBeVisible();
    logger.info('Portfolio loaded');
    
    await optimizationPage.selectOptimizationAlgorithm('Multi-Factor Optimization');
    await expect(optimizationPage.algorithmConfigurationOptions).toBeVisible();
    logger.info('Factor-based algorithm selected');
    
    await optimizationPage.configureFactorExposures(['Value', 'Momentum', 'Quality'], ['0.3', '0.2', '0.5']);
    await expect(optimizationPage.parametersConfirmation).toBeVisible();
    logger.info('Factor parameters configured');
    
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    await expect(optimizationPage.optimizationResults).toContainText('Optimized allocation');
    await expect(optimizationPage.optimizationResults).toContainText('factor exposure');
    logger.info('Factor-based optimization executed successfully');
  });

  test('TC-8393: Record optimization run for audit', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8393: Recording optimization run for audit');
    
    await optimizationPage.navigate();
    
    await optimizationPage.selectPortfolio('AUDIT_TEST_PORTFOLIO');
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance');
    await expect(optimizationPage.algorithmConfigurationOptions).toBeVisible();
    logger.info('Portfolio and algorithm selected');
    
    await optimizationPage.configureOptimizationParameters('8%', '12%', '');
    await expect(optimizationPage.parametersConfirmation).toBeVisible();
    logger.info('Parameters set');
    
    await optimizationPage.executeOptimization();
    await expect(optimizationPage.optimizationResults).toBeVisible();
    logger.info('Optimization completed');
    
    await optimizationPage.reviewOptimizationRecord();
    await expect(optimizationPage.optimizationRecord).toBeVisible();
    await expect(optimizationPage.optimizationRecord).toContainText('Run ID');
    await expect(optimizationPage.optimizationRecord).toContainText('Algorithm: Mean-Variance');
    await expect(optimizationPage.optimizationRecord).toContainText('Target Return 8%');
    await expect(optimizationPage.optimizationRecord).toContainText('Risk Limit 12%');
    await expect(optimizationPage.optimizationRecord).toContainText('Optimized Allocation');
    await expect(optimizationPage.optimizationRecord).toContainText('Timestamp');
    logger.info('Optimization run recorded with all details for audit');
  });

  test('TC-8394: Handle insufficient market data for optimization', async ({ page }) => {
    const logger = new Logger();
    const optimizationPage = new PortfolioOptimizationPage(page);
    
    logger.info('Test Case 8394: Testing insufficient data handling');
    
    await optimizationPage.navigate();
    
    await optimizationPage.selectPortfolio('INCOMPLETE_DATA_PORTFOLIO');
    await expect(optimizationPage.portfolioAllocationDetails).toBeVisible();
    logger.info('Portfolio with incomplete data selected');
    
    await optimizationPage.selectOptimizationAlgorithm('Mean-Variance');
    await optimizationPage.configureOptimizationParameters('10%', '', '');
    logger.info('Algorithm and parameters set');
    
    await optimizationPage.attemptOptimization();
    await expect(optimizationPage.errorMessage).toBeVisible();
    await expect(optimizationPage.errorMessage).toContainText('Optimization failed');
    await expect(optimizationPage.errorMessage).toContainText('Insufficient market data');
    await expect(optimizationPage.errorMessage).toContainText('Missing: Historical returns for 3 assets');
    await expect(optimizationPage.errorMessage).toContainText('Covariance matrix incomplete');
    await expect(optimizationPage.errorMessage).toContainText('Required: Minimum 2 years of daily returns');
    logger.info('System detected insufficient data and returned error');
  });

});
