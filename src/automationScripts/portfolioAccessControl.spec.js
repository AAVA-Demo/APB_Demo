const { test, expect } = require('@playwright/test');
const { AccessControlPage } = require('./pages/accessControl.page');
const { Logger } = require('../utils/logger');

test.describe('Portfolio Access Control Tests', () => {

  test('TC-8419: Deny access to portfolio without view permissions', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8419: Testing portfolio access denial');
    
    await accessPage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded');
    
    await accessPage.login('no_access_user@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated');
    
    await accessPage.navigateToPortfolioList();
    await accessPage.attemptAccessToPortfolio('RESTRICTED_PORTFOLIO_001');
    await expect(accessPage.accessDeniedError).toBeVisible();
    await expect(accessPage.accessDeniedError).toContainText('Access Denied');
    await expect(accessPage.accessDeniedError).toContainText('You do not have permission to view this portfolio');
    await expect(accessPage.accessDeniedError).toContainText('Contact your administrator for access');
    logger.info('Access denied with appropriate message');
  });

  test('TC-8420: Grant access and log portfolio view', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8420: Testing authorized portfolio access and logging');
    
    await accessPage.navigate();
    
    await accessPage.login('authorized_user@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated');
    
    await accessPage.navigateToPortfolioList();
    await accessPage.accessPortfolio('PORTFOLIO_A');
    await expect(accessPage.portfolioDetails).toBeVisible();
    logger.info('User successfully accessed assigned portfolio');
    
    await accessPage.verifyAuditTrail('authorized_user@example.com', 'PORTFOLIO_A');
    await expect(accessPage.auditLog).toBeVisible();
    await expect(accessPage.auditLog).toContainText('User: authorized_user@example.com');
    await expect(accessPage.auditLog).toContainText('Portfolio: PORTFOLIO_A');
    await expect(accessPage.auditLog).toContainText('Action: View');
    await expect(accessPage.auditLog).toContainText('Timestamp');
    await expect(accessPage.auditLog).toContainText('Result: Success');
    logger.info('Access logged in audit trail');
  });

  test('TC-8421: Log unauthorized portfolio access attempt', async ({ page }) => {
    const logger = new Logger();
    const accessPage = new AccessControlPage(page);
    
    logger.info('Test Case 8421: Testing unauthorized access logging');
    
    await accessPage.navigate();
    
    await accessPage.login('unauthorized_user@example.com', 'password');
    await expect(accessPage.userProfile).toBeVisible();
    logger.info('User authenticated');
    
    await accessPage.navigateToPortfolioList();
    await accessPage.attemptAccessToPortfolio('CONFIDENTIAL_PORTFOLIO_X');
    await expect(accessPage.accessDeniedError).toBeVisible();
    logger.info('Access denied');
    
    await accessPage.reviewAuditLog();
    await expect(accessPage.auditLog).toBeVisible();
    await expect(accessPage.auditLog).toContainText('Timestamp');
    await expect(accessPage.auditLog).toContainText('User: unauthorized_user@example.com');
    await expect(accessPage.auditLog).toContainText('Action: Access_Attempt');
    await expect(accessPage.auditLog).toContainText('Resource: CONFIDENTIAL_PORTFOLIO_X');
    await expect(accessPage.auditLog).toContainText('Result: Denied');
    await expect(accessPage.auditLog).toContainText('Reason: Insufficient_Permissions');
    logger.info('Unauthorized access attempt recorded in audit log');
  });

});
