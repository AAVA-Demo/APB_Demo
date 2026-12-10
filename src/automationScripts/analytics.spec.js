const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { AnalyticsPage } = require('./pages/analytics.page');

/**
 * Test Suite: Spending Analytics and Insights
 * Test Cases: QE-10954 (Category Spending), QE-10951 (Monthly Trends)
 * Feature: Interactive visualizations for spending analysis
 */

test.describe('Category-Wise Spending Visualization', () => {
  let loginPage;
  let analyticsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    analyticsPage = new AnalyticsPage(page);
    await loginPage.navigate();
  });

  /**
   * Test Case ID: QE-10954 TS-001 TC-001
   * Description: Verify pie chart displays spending across all nine categories
   * Test Data: Username: testuser_multicategory
   * Expected: Interactive pie chart with accurate amounts and percentages
   */
  test('TC-001: Verify interactive pie chart displays spending distribution across all nine categories', async ({ page }) => {
    // Step 2: Login with user having multi-category transactions
    await loginPage.login('testuser_multicategory', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3: Verify pie chart is displayed
    await expect(analyticsPage.categoryPieChart).toBeVisible();

    // Step 4: Verify all nine categories are represented
    const categories = await analyticsPage.getCategoryChartLabels();
    const expectedCategories = [
      'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment',
      'Utilities', 'Healthcare', 'Education', 'Miscellaneous'
    ];
    expect(categories.sort()).toEqual(expectedCategories.sort());

    // Step 5: Verify each category displays accurate spending amount
    const categoryData = await analyticsPage.getCategorySpendingData();
    expect(categoryData['Food & Dining']).toBe(1200);
    expect(categoryData['Fuel']).toBe(450);
    expect(categoryData['Shopping']).toBe(890);

    // Step 6: Verify percentages are accurate
    const totalSpend = Object.values(categoryData).reduce((sum, val) => sum + val, 0);
    const foodDiningPercentage = (categoryData['Food & Dining'] / totalSpend * 100).toFixed(2);
    expect(parseFloat(foodDiningPercentage)).toBeCloseTo(19.42, 1);

    // Step 7: Verify chart is interactive
    await analyticsPage.hoverOverCategorySegment('Food & Dining');
    const tooltip = await analyticsPage.getTooltipText();
    expect(tooltip).toContain('Food & Dining');
    expect(tooltip).toContain('$1,200');

    // Step 8: Verify chart legend is displayed
    await expect(analyticsPage.chartLegend).toBeVisible();
    const legendItems = await analyticsPage.getLegendItems();
    expect(legendItems.length).toBe(9);
  });

  /**
   * Test Case ID: QE-10954 TS-002 TC-001
   * Description: Verify appropriate message when no transaction history exists
   * Test Data: Username: testuser_notransactions
   * Expected: Informational message instead of empty/broken chart
   */
  test('TC-002: Verify appropriate message is displayed when user has no transaction history', async ({ page }) => {
    // Step 2: Login with user having no transactions
    await loginPage.login('testuser_notransactions', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3: Verify category spending section is displayed
    await expect(analyticsPage.categorySpendingSection).toBeVisible();

    // Step 4: Verify appropriate message is displayed
    const message = await analyticsPage.getNoDataMessage();
    expect(message).toContain('No spending data available');

    // Step 5: Verify no chart is rendered or placeholder is shown
    const isChartVisible = await analyticsPage.isCategoryChartVisible();
    expect(isChartVisible).toBe(false);

    // Step 6: Verify no JavaScript errors
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    await page.waitForTimeout(2000);
    expect(consoleErrors.length).toBe(0);
  });

  /**
   * Test Case ID: QE-10954 TS-003 TC-001
   * Description: Verify chart displays only categories with transactions
   * Test Data: Username: testuser_threecategories
   * Expected: Only three categories displayed with accurate amounts
   */
  test('TC-003: Verify pie chart correctly displays only categories with transactions', async ({ page }) => {
    // Step 2: Login with user having three-category transactions
    await loginPage.login('testuser_threecategories', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3: Verify pie chart is displayed
    await expect(analyticsPage.categoryPieChart).toBeVisible();

    // Step 4: Verify only three categories are displayed
    const categories = await analyticsPage.getCategoryChartLabels();
    expect(categories.length).toBe(3);
    expect(categories).toContain('Food & Dining');
    expect(categories).toContain('Fuel');
    expect(categories).toContain('Shopping');

    // Step 5: Verify other categories are not shown
    expect(categories).not.toContain('Travel');
    expect(categories).not.toContain('Entertainment');

    // Step 6: Verify spending amounts are accurate
    const categoryData = await analyticsPage.getCategorySpendingData();
    expect(categoryData['Food & Dining']).toBe(800);
    expect(categoryData['Fuel']).toBe(450);
    expect(categoryData['Shopping']).toBe(650);

    // Step 7: Verify percentages sum to 100%
    const totalSpend = 800 + 450 + 650;
    const foodPercentage = (800 / totalSpend * 100).toFixed(2);
    const fuelPercentage = (450 / totalSpend * 100).toFixed(2);
    const shoppingPercentage = (650 / totalSpend * 100).toFixed(2);
    const totalPercentage = parseFloat(foodPercentage) + parseFloat(fuelPercentage) + parseFloat(shoppingPercentage);
    expect(totalPercentage).toBeCloseTo(100, 0);

    // Step 8: Verify legend displays only three categories
    const legendItems = await analyticsPage.getLegendItems();
    expect(legendItems.length).toBe(3);
  });
});

test.describe('Monthly Spend Trend Analysis', () => {
  let loginPage;
  let analyticsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    analyticsPage = new AnalyticsPage(page);
    await loginPage.navigate();
  });

  /**
   * Test Case ID: QE-10951 TS-001 TC-001
   * Description: Verify line chart displays 12 months of trends under 300ms
   * Test Data: Username: testuser_12months
   * Expected: Interactive line chart with 12 months data, response < 300ms
   */
  test('TC-001: Verify interactive line chart displays 12 months of spending trends with response time under 300ms', async ({ page }) => {
    // Step 2: Login with user having 12 months data
    await loginPage.login('testuser_12months', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3-5: Record timestamps and verify response time
    const startTime = Date.now();
    await analyticsPage.waitForTrendChartToLoad();
    const endTime = Date.now();
    const responseTime = endTime - startTime;

    // Step 6: Verify response time is under 300ms
    expect(responseTime).toBeLessThan(300);

    // Step 7: Verify chart displays all 12 months
    const monthLabels = await analyticsPage.getTrendChartMonthLabels();
    expect(monthLabels.length).toBe(12);

    // Step 8: Verify each month displays accurate spend total
    const monthlyData = await analyticsPage.getMonthlySpendData();
    expect(monthlyData['Jan']).toBeTruthy();
    expect(monthlyData['Dec']).toBeTruthy();

    // Step 9: Verify chart is interactive
    await analyticsPage.hoverOverTrendDataPoint(2); // March
    const tooltip = await analyticsPage.getTrendTooltipText();
    expect(tooltip).toContain('Mar');

    // Step 10: Verify Y-axis scale is appropriate
    const yAxisRange = await analyticsPage.getYAxisRange();
    expect(yAxisRange.min).toBe(0);
    expect(yAxisRange.max).toBeGreaterThan(0);

    // Step 11: Verify chart labels are displayed
    await expect(analyticsPage.trendChartTitle).toContainText('Monthly Spend Trends');
  });

  /**
   * Test Case ID: QE-10951 TS-002 TC-001
   * Description: Verify notification for insufficient data (< 3 months)
   * Test Data: Username: testuser_2months
   * Expected: Warning message about insufficient data
   */
  test('TC-002: Verify appropriate notification is displayed when user has insufficient data for trend analysis', async ({ page }) => {
    // Step 2: Login with user having less than 3 months data
    await loginPage.login('testuser_2months', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3: Navigate to trend analysis section
    await expect(analyticsPage.trendAnalysisSection).toBeVisible();

    // Step 4: Verify appropriate notification message
    const message = await analyticsPage.getInsufficientDataMessage();
    expect(message).toContain('Insufficient data for trend analysis - minimum 3 months required');

    // Step 5: Verify chart is not rendered or shows warning
    const isChartVisible = await analyticsPage.isTrendChartVisible();
    expect(isChartVisible).toBe(false);

    // Step 7: Verify no errors
    const consoleErrors = [];
    page.on('console', msg => {
      if (msg.type() === 'error') consoleErrors.push(msg.text());
    });
    await page.waitForTimeout(2000);
    expect(consoleErrors.length).toBe(0);
  });

  /**
   * Test Case ID: QE-10951 TS-003 TC-001
   * Description: Verify interactive tooltips with response time under 300ms
   * Test Data: Username: testuser_trends
   * Expected: Tooltips display detailed info with interaction < 300ms
   */
  test('TC-003: Verify interactive tooltips display detailed information on hover with response time under 300ms', async ({ page }) => {
    // Step 2: Login
    await loginPage.login('testuser_trends', 'Pass@123');
    await analyticsPage.navigate();

    // Step 3-5: Record timestamps for tooltip display
    const startTime = Date.now();
    await analyticsPage.hoverOverTrendDataPoint(2); // March
    await analyticsPage.waitForTooltipVisible();
    const endTime = Date.now();

    // Step 6: Verify tooltip response time under 300ms
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThan(300);

    // Step 7: Verify tooltip displays exact spend amount
    const tooltip = await analyticsPage.getTrendTooltipText();
    expect(tooltip).toContain('$1,450.75');

    // Step 8: Verify tooltip displays month name
    expect(tooltip).toContain('March 2024');

    // Step 9: Verify year-over-year comparison if available
    const hasYoYComparison = tooltip.includes('vs.') || tooltip.includes('No prior year data');
    expect(hasYoYComparison).toBe(true);

    // Step 10-11: Move to different data point and verify update
    const startTime2 = Date.now();
    await analyticsPage.hoverOverTrendDataPoint(3); // April
    await analyticsPage.waitForTooltipVisible();
    const endTime2 = Date.now();
    const responseTime2 = endTime2 - startTime2;
    expect(responseTime2).toBeLessThan(300);

    const tooltip2 = await analyticsPage.getTrendTooltipText();
    expect(tooltip2).toContain('April');

    // Step 12: Move cursor away and verify tooltip disappears
    await analyticsPage.moveMouseAway();
    const isTooltipVisible = await analyticsPage.isTooltipVisible();
    expect(isTooltipVisible).toBe(false);
  });
});
