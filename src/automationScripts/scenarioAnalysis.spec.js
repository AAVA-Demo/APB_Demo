const { test, expect } = require('@playwright/test');
const { ScenarioAnalysisPage } = require('./pages/scenarioAnalysis.page');
const { Logger } = require('../utils/logger');

test.describe('Scenario Analysis Tests', () => {

  test('TC-8398: Execute scenario analysis with predefined scenarios', async ({ page }) => {
    const logger = new Logger();
    const scenarioPage = new ScenarioAnalysisPage(page);
    
    logger.info('Test Case 8398: Executing scenario analysis');
    
    await scenarioPage.navigate();
    await expect(page).toHaveURL(/analysis/);
    logger.info('Application loaded successfully');
    
    await scenarioPage.selectPortfolio('SCENARIO_TEST_PORTFOLIO');
    await expect(scenarioPage.portfolioMetrics).toBeVisible();
    logger.info('Portfolio loaded with current metrics');
    
    await scenarioPage.selectMarketScenarios(['Market_Crash_2008', 'Bull_Market_2020', 'High_Inflation_1980s']);
    logger.info('Market scenarios selected');
    
    await scenarioPage.executeScenarioAnalysis();
    await expect(scenarioPage.scenarioAnalysisResults).toBeVisible();
    logger.info('Scenario analysis executed');
    
    await scenarioPage.reviewAnalysisReport();
    await expect(scenarioPage.analysisReport).toBeVisible();
    await expect(scenarioPage.analysisReport).toContainText('Executive Summary');
    await expect(scenarioPage.analysisReport).toContainText('Scenario Impacts');
    await expect(scenarioPage.analysisReport).toContainText('Portfolio Metrics Comparison');
    await expect(scenarioPage.analysisReport).toContainText('Risk Analysis');
    await expect(scenarioPage.analysisReport).toContainText('Recommendations');
    logger.info('Comprehensive report generated with scenario impacts');
  });

  test('TC-8399: Validate scenario analysis results accuracy', async ({ page }) => {
    const logger = new Logger();
    const scenarioPage = new ScenarioAnalysisPage(page);
    
    logger.info('Test Case 8399: Validating scenario analysis accuracy');
    
    await scenarioPage.navigate();
    
    await scenarioPage.selectPortfolio('BALANCED_PORTFOLIO_60_40');
    await expect(scenarioPage.portfolioMetrics).toBeVisible();
    logger.info('Portfolio loaded');
    
    await scenarioPage.executeScenarioAnalysisWithMultipleConditions(['Bear_Market', 'Bull_Market', 'Rising_Rates']);
    await expect(scenarioPage.scenarioAnalysisResults).toBeVisible();
    logger.info('Analysis executed successfully');
    
    await scenarioPage.reviewCalculatedMetrics();
    await expect(scenarioPage.scenarioMetrics).toBeVisible();
    await expect(scenarioPage.scenarioMetrics).toContainText('Portfolio Return');
    await expect(scenarioPage.scenarioMetrics).toContainText('Volatility');
    await expect(scenarioPage.scenarioMetrics).toContainText('Maximum Drawdown');
    await expect(scenarioPage.scenarioMetrics).toContainText('Value at Risk');
    await expect(scenarioPage.scenarioMetrics).toContainText('Expected Shortfall');
    logger.info('Calculated metrics displayed for each scenario');
    
    await scenarioPage.validateResultsAccuracy();
    await expect(scenarioPage.validationResults).toBeVisible();
    await expect(scenarioPage.validationResults).toContainText('Bear Market shows negative returns');
    await expect(scenarioPage.validationResults).toContainText('Bull Market shows positive returns');
    await expect(scenarioPage.validationResults).toContainText('Rising Rates shows bond value decline');
    logger.info('Results align with expected portfolio behavior');
  });

  test('TC-8400: Handle invalid scenario data', async ({ page }) => {
    const logger = new Logger();
    const scenarioPage = new ScenarioAnalysisPage(page);
    
    logger.info('Test Case 8400: Testing invalid scenario data handling');
    
    await scenarioPage.navigate();
    
    await scenarioPage.selectPortfolio('TEST_PORTFOLIO');
    await expect(scenarioPage.portfolioMetrics).toBeVisible();
    logger.info('Portfolio selected');
    
    await scenarioPage.configureInvalidScenario('Custom_Scenario');
    logger.info('Invalid scenario parameters entered');
    
    await scenarioPage.attemptScenarioAnalysis();
    await expect(scenarioPage.errorMessage).toBeVisible();
    await expect(scenarioPage.errorMessage).toContainText('Scenario analysis failed');
    await expect(scenarioPage.errorMessage).toContainText('Invalid scenario data');
    await expect(scenarioPage.errorMessage).toContainText('Missing equity return assumptions for 5 assets');
    await expect(scenarioPage.errorMessage).toContainText('Correlation matrix incomplete (60% populated, 100% required)');
    logger.info('System rejected scenario analysis with invalid data');
  });

});
