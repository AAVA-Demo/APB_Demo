const { test, expect } = require('@playwright/test');
const { ReportingPage } = require('./pages/reporting.page');
const { Logger } = require('../utils/logger');

test.describe('Report Export Tests', () => {

  test('TC-8378: Export report to downstream system', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8378: Exporting report to downstream system');
    
    await reportingPage.navigateToReporting();
    
    await reportingPage.selectExistingReport('Monthly_Portfolio_Report_Nov2024');
    await expect(reportingPage.reportExportSection).toBeVisible();
    logger.info('Report available for export');
    
    await reportingPage.selectDownstreamSystem('Regulatory_Reporting_System', 'XML');
    await expect(reportingPage.exportFormatDropdown).toBeVisible();
    logger.info('Downstream system selected');
    
    await reportingPage.initiateExport('Regulatory_XML_v2.0');
    await expect(reportingPage.generatedReport).toBeVisible();
    logger.info('Export process completed');
    
    await reportingPage.verifyExportStatus();
    await expect(reportingPage.exportStatusLog).toBeVisible();
    await expect(reportingPage.exportStatusLog).toContainText('timestamp');
    await expect(reportingPage.exportStatusLog).toContainText('destination');
    await expect(reportingPage.exportStatusLog).toContainText('format');
    await expect(reportingPage.exportStatusLog).toContainText('success');
    logger.info('Export status logged in audit trail');
  });

  test('TC-8379: Validate data integrity during export', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8379: Validating data integrity during export');
    
    await reportingPage.navigateToReporting();
    
    await reportingPage.selectReportTemplate('Test_Portfolio_Report');
    await reportingPage.generateReport();
    await expect(reportingPage.generatedReport).toBeVisible();
    logger.info('Report generated with known dataset');
    
    await reportingPage.exportReport('Data_Warehouse', 'CSV');
    await expect(reportingPage.generatedReport).toBeVisible();
    logger.info('Report exported successfully');
    
    await reportingPage.verifyDataIntegrity('500');
    await expect(reportingPage.dataIntegrityValidation).toBeVisible();
    await expect(reportingPage.dataIntegrityValidation).toContainText('Record count match');
    await expect(reportingPage.dataIntegrityValidation).toContainText('Checksum validation');
    await expect(reportingPage.dataIntegrityValidation).toContainText('Field-level data comparison');
    logger.info('Data integrity maintained during transmission');
    
    await reportingPage.validateExportCompleteness('25', '500');
    await expect(reportingPage.dataValidationSuccess).toBeVisible();
    await expect(reportingPage.dataValidationSuccess).toContainText('All 25 report columns');
    await expect(reportingPage.dataValidationSuccess).toContainText('All 500 records');
    logger.info('All fields and records present in downstream system');
  });

  test('TC-8380: Handle downstream system unavailability during export', async ({ page }) => {
    const logger = new Logger();
    const reportingPage = new ReportingPage(page);
    
    logger.info('Test Case 8380: Testing downstream unavailability handling');
    
    await reportingPage.navigateToReporting();
    
    await reportingPage.selectExistingReport('Daily_Portfolio_Report');
    await expect(reportingPage.reportExportSection).toBeVisible();
    logger.info('Report ready for export');
    
    await reportingPage.simulateDownstreamUnavailability('External_Reporting_System');
    await reportingPage.attemptExport();
    logger.info('Export attempted to unavailable system');
    
    await reportingPage.verifyRetryQueue();
    await expect(reportingPage.exportStatusLog).toBeVisible();
    await expect(reportingPage.exportStatusLog).toContainText('Export_Retry_Queue');
    await expect(reportingPage.exportStatusLog).toContainText('Retry Interval: 15 minutes');
    logger.info('Export queued for automatic retry');
    
    await reportingPage.verifyUserNotification();
    await expect(reportingPage.exportRetryNotification).toBeVisible();
    await expect(reportingPage.exportRetryNotification).toContainText('Export to External_Reporting_System temporarily failed');
    await expect(reportingPage.exportRetryNotification).toContainText('Export queued for automatic retry');
    logger.info('User notified of temporary failure');
  });

});
