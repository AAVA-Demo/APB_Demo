const { test, expect } = require('@playwright/test');
const { PortfolioManagementPage } = require('./pages/portfolioManagement.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Management Tests', () => {

  test('TC-8387: Create new portfolio with complete configuration', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8387: Creating new portfolio');
    
    await portfolioPage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded successfully');
    
    await portfolioPage.navigateToCreatePortfolio();
    await expect(portfolioPage.portfolioCreationWorkflow).toBeVisible();
    logger.info('Portfolio creation workflow displayed');
    
    await portfolioPage.enterBasicInformation('Growth_Portfolio_2024', 'Aggressive growth strategy for high-net-worth clients');
    await expect(portfolioPage.basicInfoConfirmation).toBeVisible();
    logger.info('Portfolio name and description accepted');
    
    await portfolioPage.defineInvestmentObjectives('Capital Growth', '12% annually', 'High');
    await expect(portfolioPage.objectivesConfirmation).toBeVisible();
    logger.info('Investment objectives configured');
    
    await portfolioPage.configureInstrumentAllocations('60', '20', '15', '5');
    await expect(portfolioPage.allocationsValidation).toBeVisible();
    logger.info('Instrument allocations validated');
    
    await portfolioPage.savePortfolio();
    await expect(portfolioPage.portfolioCreationSuccess).toBeVisible();
    await expect(portfolioPage.portfolioCreationSuccess).toContainText('successfully created');
    await expect(portfolioPage.portfolioCreationSuccess).toContainText('Active');
    logger.info('Portfolio successfully created and saved');
  });

  test('TC-8388: Verify new portfolio availability in analysis module', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8388: Verifying new portfolio availability');
    
    await portfolioPage.navigate();
    
    await portfolioPage.createPortfolio('Test_New_Portfolio', '50', '30', '20');
    await expect(portfolioPage.portfolioCreationSuccess).toBeVisible();
    logger.info('Portfolio successfully created');
    
    await portfolioPage.navigateToAnalysisModule();
    await expect(portfolioPage.analysisModule).toBeVisible();
    logger.info('Analysis module loaded');
    
    await portfolioPage.selectPortfolioForAnalysis('Test_New_Portfolio');
    await expect(portfolioPage.portfolioSelected).toBeVisible();
    logger.info('Newly created portfolio available and selected');
    
    await portfolioPage.executeAnalysisOperations();
    await expect(portfolioPage.analysisResults).toBeVisible();
    await expect(portfolioPage.analysisResults).toContainText('Risk Analysis');
    await expect(portfolioPage.analysisResults).toContainText('Performance Projection');
    await expect(portfolioPage.analysisResults).toContainText('Optimization Suggestions');
    logger.info('Analysis operations executed successfully');
  });

  test('TC-8389: Reject portfolio with invalid allocation total', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8389: Testing invalid allocation rejection');
    
    await portfolioPage.navigate();
    
    await portfolioPage.navigateToCreatePortfolio();
    await expect(portfolioPage.portfolioCreationWorkflow).toBeVisible();
    logger.info('Portfolio creation workflow displayed');
    
    await portfolioPage.enterBasicInformation('Invalid_Allocation_Portfolio', 'Balanced Growth');
    await expect(portfolioPage.basicInfoConfirmation).toBeVisible();
    logger.info('Basic information accepted');
    
    await portfolioPage.configureInvalidAllocations('60', '25', '10');
    logger.info('Invalid allocations entered (total 95%)');
    
    await portfolioPage.attemptSavePortfolio();
    await expect(portfolioPage.errorMessage).toBeVisible();
    await expect(portfolioPage.errorMessage).toContainText('Portfolio creation failed');
    await expect(portfolioPage.errorMessage).toContainText('Total allocation percentages must equal 100%');
    await expect(portfolioPage.errorMessage).toContainText('Current total: 95%');
    logger.info('System rejected portfolio with allocation validation error');
  });

  test('TC-8390: Reject portfolio with constraint violations', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8390: Testing constraint violation rejection');
    
    await portfolioPage.navigate();
    
    await portfolioPage.navigateToCreatePortfolio();
    await expect(portfolioPage.portfolioCreationWorkflow).toBeVisible();
    
    await portfolioPage.enterPortfolioWithConstraintViolation('Constraint_Violation_Portfolio', '95', '5');
    logger.info('Portfolio with constraint violation entered');
    
    await portfolioPage.attemptSavePortfolio();
    await expect(portfolioPage.errorMessage).toBeVisible();
    await expect(portfolioPage.errorMessage).toContainText('Portfolio creation failed');
    await expect(portfolioPage.errorMessage).toContainText('Equity allocation (95%) exceeds maximum allowed (80%)');
    logger.info('System rejected portfolio with constraint violation message');
  });

});
