const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { DashboardPage } = require('./pages/dashboard.page');

/**
 * Test Suite: Dashboard KPI Display System
 * Test Cases: QE-10956 TS-001 TC-001, QE-10956 TS-002 TC-001, QE-10956 TS-003 TC-001
 * Feature: Dashboard KPIs and Credit Card Overview
 */

test.describe('Dashboard KPI Display System', () => {
  let loginPage;
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    await loginPage.navigate();
  });

  /**
   * Test Case ID: QE-10956 TS-001 TC-001
   * Description: Verify consolidated KPI display for user with three active credit cards
   * Test Data: Username: testuser_3cards, Password: Pass@123
   * Expected: All KPIs display aggregated values across three cards
   */
  test('TC-001: Verify consolidated KPI display for user with three active credit cards', async ({ page }) => {
    // Step 1: Launch application - handled in beforeEach
    await expect(page).toHaveURL(/login/);

    // Step 2-3: Login with user having three active credit cards
    await loginPage.login('testuser_3cards', 'Pass@123');

    // Step 3: Verify dashboard loads with KPI section visible
    await expect(dashboardPage.kpiSection).toBeVisible();

    // Step 4: Verify Monthly Spend KPI displays aggregated value
    const monthlySpend = await dashboardPage.getKPIValue('Monthly Spend');
    expect(monthlySpend).toBe('$5,234');

    // Step 5: Verify Total Credit Limit KPI displays aggregated value
    const totalCreditLimit = await dashboardPage.getKPIValue('Total Credit Limit');
    expect(totalCreditLimit).toBe('$50,000');

    // Step 6: Verify Available Credit KPI displays aggregated value
    const availableCredit = await dashboardPage.getKPIValue('Available Credit');
    expect(availableCredit).toBe('$35,766');

    // Step 7: Verify Outstanding Amount KPI displays aggregated value
    const outstandingAmount = await dashboardPage.getKPIValue('Outstanding Amount');
    expect(outstandingAmount).toBe('$14,234');

    // Step 8: Verify KPI calculations are mathematically accurate
    const totalLimit = parseFloat(totalCreditLimit.replace(/[$,]/g, ''));
    const available = parseFloat(availableCredit.replace(/[$,]/g, ''));
    const outstanding = parseFloat(outstandingAmount.replace(/[$,]/g, ''));
    expect(totalLimit - available).toBe(outstanding);
  });

  /**
   * Test Case ID: QE-10956 TS-002 TC-001
   * Description: Verify appropriate message when user has no credit cards linked
   * Test Data: Username: testuser_nocards, Password: Pass@123
   * Expected: Informational message displayed instead of zero/null values
   */
  test('TC-002: Verify appropriate message is displayed when user has no credit cards linked', async ({ page }) => {
    // Step 1-3: Login with user having no credit cards
    await loginPage.login('testuser_nocards', 'Pass@123');

    // Step 4: Verify KPI section displays appropriate message
    const message = await dashboardPage.getNoCardsMessage();
    expect(message).toContain('No credit cards found. Please add a credit card to view KPIs');

    // Step 5: Verify no KPI cards display zero or null values
    const kpiCardsVisible = await dashboardPage.areKPICardsVisible();
    expect(kpiCardsVisible).toBe(false);

    // Step 6: Verify user is provided with option to add credit card
    await expect(dashboardPage.addCardButton).toBeVisible();
  });

  /**
   * Test Case ID: QE-10956 TS-003 TC-001
   * Description: Verify automatic data refresh of KPIs every 10 seconds
   * Test Data: Username: testuser_refresh, Password: Pass@123
   * Expected: KPIs update automatically without manual page refresh
   */
  test('TC-003: Verify automatic data refresh of KPIs every 10 seconds without manual page refresh', async ({ page }) => {
    // Step 1-2: Login and note initial KPI values
    await loginPage.login('testuser_refresh', 'Pass@123');
    
    const initialMonthlySpend = await dashboardPage.getKPIValue('Monthly Spend');
    const initialOutstanding = await dashboardPage.getKPIValue('Outstanding Amount');
    const initialAvailable = await dashboardPage.getKPIValue('Available Credit');

    // Step 3: Simulate backend transaction update (via API intercept)
    await page.route('**/api/dashboard/kpis', async route => {
      const json = {
        monthlySpend: 5250,
        totalCreditLimit: 40000,
        availableCredit: 29750,
        outstandingAmount: 10250
      };
      await route.fulfill({ json });
    });

    // Step 4: Wait for 10 seconds auto-refresh
    await page.waitForTimeout(10000);

    // Step 5: Verify Monthly Spend KPI automatically updates
    const updatedMonthlySpend = await dashboardPage.getKPIValue('Monthly Spend');
    expect(updatedMonthlySpend).toBe('$5,250');

    // Step 6: Verify Outstanding Amount KPI automatically updates
    const updatedOutstanding = await dashboardPage.getKPIValue('Outstanding Amount');
    expect(updatedOutstanding).toBe('$10,250');

    // Step 7: Verify Available Credit KPI automatically updates
    const updatedAvailable = await dashboardPage.getKPIValue('Available Credit');
    expect(updatedAvailable).toBe('$29,750');

    // Step 8: Verify no manual page refresh was required
    const navigationCount = await page.evaluate(() => window.performance.navigation.type);
    expect(navigationCount).toBe(0); // 0 means no reload
  });
});
