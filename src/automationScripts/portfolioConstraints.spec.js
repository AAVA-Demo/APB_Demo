const { test, expect } = require('@playwright/test');
const { PortfolioConstraintsPage } = require('./pages/portfolioConstraints.page');
const { PortfolioManagementPage } = require('./pages/portfolioManagement.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Constraints Tests', () => {

  test('TC-8395: Define portfolio constraints for strategy', async ({ page }) => {
    const logger = new Logger();
    const constraintsPage = new PortfolioConstraintsPage(page);
    
    logger.info('Test Case 8395: Defining portfolio constraints');
    
    await constraintsPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(page).toHaveURL(/portfolio/);
    await expect(constraintsPage.adminPrivileges).toBeVisible();
    logger.info('Application loaded with admin privileges');
    
    await constraintsPage.navigateToConstraintsManagement();
    await expect(constraintsPage.constraintsManagementInterface).toBeVisible();
    logger.info('Constraints management interface displayed');
    
    await constraintsPage.selectStrategy('Conservative_Growth_Strategy');
    await expect(constraintsPage.constraintConfigurationOptions).toBeVisible();
    logger.info('Strategy selected');
    
    await constraintsPage.defineConstraints('60', '10', '25', '30');
    await expect(constraintsPage.constraintsValidation).toBeVisible();
    logger.info('Constraints validated');
    
    await constraintsPage.saveConstraints();
    await expect(constraintsPage.constraintsSaveSuccess).toBeVisible();
    await expect(constraintsPage.constraintsSaveSuccess).toContainText('stored centrally');
    await expect(constraintsPage.constraintsSaveSuccess).toContainText('Conservative_Growth_Strategy');
    logger.info('Constraints stored centrally for strategy');
  });

  test('TC-8396: Block portfolio modification violating constraints', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    const constraintsPage = new PortfolioConstraintsPage(page);
    
    logger.info('Test Case 8396: Testing constraint violation blocking');
    
    await portfolioPage.navigate();
    
    await constraintsPage.openPortfolioWithConstraints('CONSTRAINED_PORTFOLIO_001');
    await expect(constraintsPage.portfolioDetails).toBeVisible();
    await expect(constraintsPage.applicableConstraints).toBeVisible();
    logger.info('Portfolio loaded with applicable constraints');
    
    await constraintsPage.attemptConstraintViolatingModification('70');
    logger.info('Attempted to increase equity allocation to 70%');
    
    await constraintsPage.attemptSaveModification();
    await expect(constraintsPage.errorMessage).toBeVisible();
    await expect(constraintsPage.errorMessage).toContainText('Portfolio modification blocked');
    await expect(constraintsPage.errorMessage).toContainText('Constraint violation');
    await expect(constraintsPage.errorMessage).toContainText('Equity allocation (70%) exceeds maximum allowed (60%)');
    await expect(constraintsPage.errorMessage).toContainText('Conservative_Growth_Strategy');
    logger.info('System blocked modification with constraint violation details');
  });

  test('TC-8397: Reject new portfolio exceeding risk boundaries', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    const constraintsPage = new PortfolioConstraintsPage(page);
    
    logger.info('Test Case 8397: Testing risk boundary validation');
    
    await portfolioPage.navigate();
    
    await portfolioPage.navigateToCreatePortfolio();
    await expect(portfolioPage.portfolioCreationWorkflow).toBeVisible();
    logger.info('Portfolio creation workflow displayed');
    
    await constraintsPage.selectStrategyWithConstraints('Aggressive_Growth');
    await expect(constraintsPage.applicableConstraints).toBeVisible();
    logger.info('Strategy selected with constraints displayed');
    
    await constraintsPage.configurePortfolioExceedingBoundaries('25', '25');
    logger.info('Configuration exceeding risk boundaries entered');
    
    await portfolioPage.attemptSavePortfolio();
    await expect(constraintsPage.errorMessage).toBeVisible();
    await expect(constraintsPage.errorMessage).toContainText('Portfolio creation failed');
    await expect(constraintsPage.errorMessage).toContainText('Multiple constraint violations');
    await expect(constraintsPage.errorMessage).toContainText('Single asset allocation (25%) exceeds maximum (15%)');
    await expect(constraintsPage.errorMessage).toContainText('Portfolio risk (25%) exceeds maximum allowed (20%)');
    logger.info('System rejected portfolio with multiple constraint violations');
  });

});
