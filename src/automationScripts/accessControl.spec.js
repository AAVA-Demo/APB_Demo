const { test, expect } = require('@playwright/test');
const { AccessControlPage } = require('./pages/accessControl.page');
const { Logger } = require('../utils/logger');

test.describe('Access Control and Security Tests', () => {

  test('TC-8384: Deny access to report without required permissions', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8384: Testing access denial for unauthorized user');
    
    await accessPage.navigateToReporting();
    await expect(page).toHaveURL(/reporting/);
    logger.info('Application loaded successfully');
    
    await accessPage.login('limited_user@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated and logged in');
    
    await accessPage.navigateToSensitiveReports();
    logger.info('Navigating to sensitive report section');
    
    await accessPage.attemptAccessToReport('Executive_Portfolio_Performance_Report');
    await expect(accessPage.accessDeniedError).toBeVisible();
    await expect(accessPage.accessDeniedError).toContainText('Access Denied');
    await expect(accessPage.accessDeniedError).toContainText('You do not have required permissions');
    await expect(accessPage.accessDeniedError).toContainText('Required role: Portfolio_Manager or higher');
    logger.info('Access denied with appropriate error message');
  });

  test('TC-8385: Grant access and log audit trail for authorized user', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8385: Testing authorized access and audit logging');
    
    await accessPage.navigateToReporting();
    
    await accessPage.login('manager@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated with Portfolio_Manager role');
    
    await accessPage.navigateToSensitiveReports();
    await expect(accessPage.sensitiveReportsSection).toBeVisible();
    logger.info('Sensitive reports accessible');
    
    await accessPage.accessSensitiveReport('Executive_Portfolio_Performance_Report');
    await expect(accessPage.reportContent).toBeVisible();
    logger.info('User successfully accessed sensitive report');
    
    await accessPage.exportReport('PDF');
    await expect(accessPage.exportSuccess).toBeVisible();
    logger.info('Report exported successfully');
    
    await accessPage.verifyAuditTrail('manager@example.com', 'Executive_Portfolio_Performance_Report');
    await expect(accessPage.auditLog).toBeVisible();
    await expect(accessPage.auditLog).toContainText('manager@example.com');
    await expect(accessPage.auditLog).toContainText('Executive_Portfolio_Performance_Report');
    await expect(accessPage.auditLog).toContainText('View');
    await expect(accessPage.auditLog).toContainText('Export');
    logger.info('Access and export actions logged in audit trail');
  });

  test('TC-8386: Log unauthorized access attempt', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8386: Testing unauthorized access attempt logging');
    
    await accessPage.navigateToReporting();
    
    await accessPage.login('unauthorized_user@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated with Guest role');
    
    await accessPage.attemptAccessToReport('Confidential_Trading_Report');
    await expect(accessPage.accessDeniedError).toBeVisible();
    logger.info('Access denied');
    
    await accessPage.reviewAuditLog();
    await expect(accessPage.auditLog).toBeVisible();
    await expect(accessPage.auditLog).toContainText('unauthorized_user@example.com');
    await expect(accessPage.auditLog).toContainText('Confidential_Trading_Report');
    await expect(accessPage.auditLog).toContainText('Access_Denied');
    await expect(accessPage.auditLog).toContainText('Insufficient_Permissions');
    logger.info('Unauthorized access attempt recorded in audit log');
  });

});
