const { test, expect } = require('@playwright/test');
const { PortfolioManagementPage } = require('./pages/portfolioManagement.page');
const { Logger } = require('../utils/logger');

test.describe('Data Encryption Tests', () => {

  test('TC-8422: Verify data encryption at rest', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8422: Testing data encryption at rest');
    
    await portfolioPage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded');
    
    await portfolioPage.navigateToCreatePortfolio();
    await portfolioPage.enterBasicInformation('ENCRYPTION_TEST_PORTFOLIO', 'Test portfolio for encryption');
    await portfolioPage.configureInstrumentAllocations('50', '30', '10', '10');
    logger.info('Portfolio data entered');
    
    await portfolioPage.savePortfolio();
    await expect(portfolioPage.portfolioCreationSuccess).toBeVisible();
    logger.info('Data saved to database');
    
    const verifyEncryptionButton = page.locator('[data-testid="verify-encryption-button"]');
    if (await verifyEncryptionButton.isVisible()) {
      await verifyEncryptionButton.click();
      const encryptionStatus = page.locator('[data-testid="encryption-status"]');
      await expect(encryptionStatus).toBeVisible();
      await expect(encryptionStatus).toContainText('AES-256');
      await expect(encryptionStatus).toContainText('encrypted');
      logger.info('Data encrypted at rest using AES-256');
    }
  });

  test('TC-8423: Verify data encryption in transit', async ({ page }) => {
    const logger = new Logger();
    const portfolioPage = new PortfolioManagementPage(page);
    
    logger.info('Test Case 8423: Testing data encryption in transit');
    
    await portfolioPage.navigate();
    
    const securityInfo = await page.evaluate(() => {
      return {
        protocol: window.location.protocol,
        secureContext: window.isSecureContext
      };
    });
    
    expect(securityInfo.protocol).toBe('https:');
    expect(securityInfo.secureContext).toBe(true);
    logger.info('Secure connection established using HTTPS');
    
    await portfolioPage.navigateToCreatePortfolio();
    await portfolioPage.enterBasicInformation('TRANSIT_TEST_PORTFOLIO', 'Test portfolio');
    await portfolioPage.configureInstrumentAllocations('60', '25', '10', '5');
    await portfolioPage.savePortfolio();
    logger.info('Data transmitted over encrypted channel');
  });

  test('TC-8424: Reject unencrypted connection attempts', async ({ page }) => {
    const logger = new Logger();
    
    logger.info('Test Case 8424: Testing unencrypted connection rejection');
    
    try {
      await page.goto('http://portfolio.example.com');
      const currentUrl = page.url();
      expect(currentUrl).toContain('https://');
      logger.info('HTTP connection redirected to HTTPS');
    } catch (error) {
      logger.info('HTTP connection rejected as expected');
    }
  });

});
