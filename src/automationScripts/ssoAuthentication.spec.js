const { test, expect } = require('@playwright/test');
const { SSOAuthenticationPage } = require('./pages/ssoAuthentication.page');
const { Logger } = require('../utils/logger');

test.describe('SSO Authentication Tests', () => {

  test('TC-8413: Authenticate through enterprise SSO', async ({ page }) => {
    const logger = new Logger();
    const ssoPage = new SSOAuthenticationPage(page);
    
    logger.info('Test Case 8413: Testing SSO authentication');
    
    await ssoPage.navigateToApplication();
    await expect(page).toHaveURL(/sso/);
    logger.info('Application redirected to SSO login page');
    
    await ssoPage.enterSSOCredentials('enterprise_user@company.com', 'enterprise_password');
    logger.info('SSO credentials entered');
    
    await ssoPage.completeSSOAuthentication();
    await expect(ssoPage.authenticationToken).toBeVisible();
    logger.info('SSO provider authenticated user');
    
    await ssoPage.verifyApplicationAccess();
    await expect(page).toHaveURL(/portfolio/);
    await expect(ssoPage.portfolioDashboard).toBeVisible();
    await expect(ssoPage.userIdentity).toContainText('enterprise_user@company.com');
    logger.info('User gained access without separate credentials');
  });

  test('TC-8414: Deny access with expired SSO token', async ({ page }) => {
    const logger = new Logger();
    const ssoPage = new SSOAuthenticationPage(page);
    
    logger.info('Test Case 8414: Testing expired SSO token handling');
    
    await ssoPage.attemptAccessWithExpiredToken();
    logger.info('Attempting access with expired token');
    
    await expect(ssoPage.accessDeniedMessage).toBeVisible();
    await expect(ssoPage.accessDeniedMessage).toContainText('Access denied');
    logger.info('Access denied for expired token');
    
    await expect(page).toHaveURL(/sso/);
    logger.info('User redirected to SSO authentication page');
  });

  test('TC-8415: Reject tampered SSO assertion', async ({ page }) => {
    const logger = new Logger();
    const ssoPage = new SSOAuthenticationPage(page);
    
    logger.info('Test Case 8415: Testing tampered assertion rejection');
    
    await ssoPage.simulateTamperedAssertion();
    logger.info('Simulated tampered SSO assertion');
    
    await expect(ssoPage.authenticationError).toBeVisible();
    await expect(ssoPage.authenticationError).toContainText('SSO authentication failed');
    await expect(ssoPage.authenticationError).toContainText('Identity assertion verification failed');
    await expect(ssoPage.authenticationError).toContainText('Invalid signature');
    logger.info('Authentication rejected for tampered assertion');
  });

});
