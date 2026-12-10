const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('./pages/dashboard.page');
const { LoginPage } = require('./pages/login.page');
const { Logger } = require('../utils/logger');

test.describe('Dashboard - Consolidated Financial Metrics (QE-10940)', () => {
  let dashboardPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
    Logger.info('Navigated to login page');
  });

  test('QE-10940 TS-001 TC-001 - Verify consolidated dashboard displays aggregated KPIs correctly across all active credit cards within 2 seconds', async ({ page }) => {
    Logger.info('Test Case: QE-10940 TS-001 TC-001');
    
    await loginPage.login('testuser', 'Pass@123');
    Logger.info('Logged in with testuser');
    
    const startTime = Date.now();
    await dashboardPage.waitForDashboardLoad();
    const loadTime = Date.now() - startTime;
    Logger.info(`Dashboard load time: ${loadTime}ms`);
    
    expect(loadTime).toBeLessThan(2000);
    
    const monthlySpend = await dashboardPage.getMonthlySpend();
    expect(monthlySpend).toBe('₹36,500.00');
    Logger.info(`Monthly Spend verified: ${monthlySpend}`);
    
    const creditLimit = await dashboardPage.getTotalCreditLimit();
    expect(creditLimit).toBe('₹150,000.00');
    Logger.info(`Total Credit Limit verified: ${creditLimit}`);
    
    const availableCredit = await dashboardPage.getAvailableCredit();
    expect(availableCredit).toBe('₹102,000.00');
    Logger.info(`Available Credit verified: ${availableCredit}`);
    
    const outstandingAmount = await dashboardPage.getOutstandingAmount();
    expect(outstandingAmount).toBe('₹48,000.00');
    Logger.info(`Outstanding Amount verified: ${outstandingAmount}`);
    
    const creditLimitNum = parseFloat(creditLimit.replace(/[₹,]/g, ''));
    const availableCreditNum = parseFloat(availableCredit.replace(/[₹,]/g, ''));
    const outstandingNum = parseFloat(outstandingAmount.replace(/[₹,]/g, ''));
    expect(creditLimitNum).toBe(availableCreditNum + outstandingNum);
    Logger.info('KPI calculation integrity verified');
  });

  test('QE-10940 TS-002 TC-001 - Verify dashboard displays zero values correctly when all credit cards have zero balances', async ({ page }) => {
    Logger.info('Test Case: QE-10940 TS-002 TC-001');
    
    await loginPage.login('testuser_zero_balance', 'Pass@123');
    Logger.info('Logged in with testuser_zero_balance');
    
    await dashboardPage.waitForDashboardLoad();
    
    const monthlySpend = await dashboardPage.getMonthlySpend();
    expect(monthlySpend).toBe('₹0.00');
    expect(monthlySpend).not.toBeNull();
    expect(monthlySpend).not.toBe('undefined');
    Logger.info('Monthly Spend verified as ₹0.00');
    
    const outstandingAmount = await dashboardPage.getOutstandingAmount();
    expect(outstandingAmount).toBe('₹0.00');
    expect(outstandingAmount).not.toBeNull();
    Logger.info('Outstanding Amount verified as ₹0.00');
    
    const creditLimit = await dashboardPage.getTotalCreditLimit();
    expect(creditLimit).toBe('₹150,000.00');
    Logger.info('Total Credit Limit verified');
    
    const availableCredit = await dashboardPage.getAvailableCredit();
    expect(availableCredit).toBe(creditLimit);
    Logger.info('Available Credit equals Credit Limit verified');
    
    await dashboardPage.verifyNoErrorsInKPIs();
    Logger.info('No null/undefined/NaN values in KPIs');
  });

  test('QE-10940 TS-003 TC-001 - Verify dashboard performance, timestamp accuracy, and visual design of KPI cards', async ({ page }) => {
    Logger.info('Test Case: QE-10940 TS-003 TC-001');
    
    await loginPage.login('testuser', 'Pass@123');
    
    const startTime = Date.now();
    await dashboardPage.waitForDashboardLoad();
    const loadTime = Date.now() - startTime;
    expect(loadTime).toBeLessThan(2000);
    Logger.info(`Dashboard load time: ${loadTime}ms (within 2s NFR)`);
    
    const timestamp = await dashboardPage.getLastUpdatedTimestamp();
    expect(timestamp).toMatch(/Last updated: \w{3} \d{1,2}, \d{4}, \d{1,2}:\d{2} (AM|PM)/);
    Logger.info(`Timestamp verified: ${timestamp}`);
    
    const timestampDate = dashboardPage.parseTimestamp(timestamp);
    const now = new Date();
    const timeDiff = Math.abs(now - timestampDate);
    expect(timeDiff).toBeLessThan(60000);
    Logger.info('Timestamp is recent and accurate');
    
    const kpiCardsDistinct = await dashboardPage.verifyKPICardsVisuallyDistinct();
    expect(kpiCardsDistinct).toBe(true);
    Logger.info('KPI cards are visually distinct');
    
    const iconsPresent = await dashboardPage.verifyKPIIcons([
      'glyphicon-credit-card',
      'glyphicon-stats',
      'glyphicon-ok-circle',
      'glyphicon-exclamation-sign'
    ]);
    expect(iconsPresent).toBe(true);
    Logger.info('All KPI icons verified');
    
    const colorCodingValid = await dashboardPage.verifyKPIColorCoding();
    expect(colorCodingValid).toBe(true);
    Logger.info('KPI color coding verified');
  });
});
