const { test, expect } = require('@playwright/test');
const { ReportingPage } = require('./pages/reporting.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Reporting Tests', () => {

  test('TC-8375: Generate standard portfolio oversight report', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8375: Generating standard portfolio oversight report');
    
    await reportingPage.navigateToReporting();
    await expect(page).toHaveURL(/reporting/);
    await expect(reportingPage.reportingDashboard).toBeVisible();
    logger.info('Reporting dashboard displayed');
    
    await reportingPage.navigateToStandardReports();
    await expect(reportingPage.standardReportTemplates).toBeVisible();
    logger.info('Standard report templates displayed');
    
    await reportingPage.selectReportTemplate('Monthly_Portfolio_Oversight_Report');
    await expect(reportingPage.reportConfigurationOptions).toBeVisible();
    logger.info('Report template selected');
    
    await reportingPage.specifyReportingPeriod('01-Nov-2024', '30-Nov-2024');
    await expect(reportingPage.periodValidationSuccess).toBeVisible();
    logger.info('Reporting period validated');
    
    await reportingPage.generateReport();
    await expect(reportingPage.generatedReport).toBeVisible();
    await expect(reportingPage.generatedReport).toContainText('Portfolio ID');
    await expect(reportingPage.generatedReport).toContainText('Holdings');
    await expect(reportingPage.generatedReport).toContainText('Performance Metrics');
    await expect(reportingPage.generatedReport).toContainText('Risk Metrics');
    await expect(reportingPage.generatedReport).toContainText('Regulatory Status');
    await expect(reportingPage.generatedReport).toContainText('Compliance Indicators');
    logger.info('Report generated with all required compliance fields');
  });

  test('TC-8376: Validate report accuracy against source data', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8376: Validating report accuracy');
    
    await reportingPage.navigateToReporting();
    
    await reportingPage.selectReportTemplate('Quarterly_Regulatory_Report');
    await reportingPage.specifyReportingPeriod('Q4-2024', '');
    await expect(reportingPage.reportConfigurationOptions).toBeVisible();
    logger.info('Report parameters configured');
    
    await reportingPage.generateReport();
    await expect(reportingPage.generatedReport).toBeVisible();
    logger.info('Report generated successfully');
    
    await reportingPage.reviewReportContent();
    await expect(reportingPage.executiveSummarySection).toBeVisible();
    await expect(reportingPage.portfolioPerformanceSection).toBeVisible();
    await expect(reportingPage.riskAnalysisSection).toBeVisible();
    await expect(reportingPage.regulatoryComplianceSection).toBeVisible();
    await expect(reportingPage.exceptionsSection).toBeVisible();
    logger.info('All required sections populated in report');
    
    await reportingPage.validateDataAccuracy('Portfolio_Curated_Data_Q4_2024');
    await expect(reportingPage.dataValidationSuccess).toBeVisible();
    await expect(reportingPage.dataValidationSuccess).toContainText('no discrepancies');
    logger.info('Report data matches source curated dataset');
  });

  test('TC-8377: Attempt report generation with incomplete data', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8377: Testing incomplete data handling');
    
    await reportingPage.navigateToReporting();
    
    await reportingPage.selectReportTemplate('Monthly_Portfolio_Report');
    await expect(reportingPage.reportConfigurationOptions).toBeVisible();
    logger.info('Report template selected');
    
    await reportingPage.specifyReportingPeriod('01-Dec-2024', '31-Dec-2024');
    await expect(reportingPage.dataValidationInProgress).toBeVisible();
    logger.info('System validating data availability');
    
    await reportingPage.attemptReportGeneration();
    await expect(reportingPage.errorMessage).toBeVisible();
    await expect(reportingPage.errorMessage).toContainText('Report generation failed');
    await expect(reportingPage.errorMessage).toContainText('Portfolio data for period 01-Dec-2024 to 31-Dec-2024 is incomplete');
    await expect(reportingPage.errorMessage).toContainText('Missing data for dates: 15-Dec-2024 to 31-Dec-2024');
    logger.info('System rejected report generation with incomplete data error');
  });

});
