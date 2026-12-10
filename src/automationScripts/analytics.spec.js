const { test, expect } = require('@playwright/test');
const { AnalyticsPage } = require('./pages/analytics.page');
const { LoginPage } = require('./pages/login.page');
const { Logger } = require('../utils/logger');

test.describe('Analytics - Category-wise Spending Visualization (QE-10937)', () => {
  let analyticsPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    analyticsPage = new AnalyticsPage(page);
    await loginPage.navigate();
    Logger.info('Navigated to login page');
  });

  test('QE-10937 TS-001 TC-001 - Verify category-wise spending displays all 9 categories with accurate data', async ({ page }) => {
    Logger.info('Test Case: QE-10937 TS-001 TC-001');
    
    await loginPage.login('testuser_allcategories', 'Pass@123');
    Logger.info('Logged in with testuser_allcategories');
    
    await analyticsPage.navigateToAnalytics();
    Logger.info('Navigated to Analytics section');
    
    const chartVisible = await analyticsPage.isCategoryChartVisible();
    expect(chartVisible).toBe(true);
    Logger.info('Category-wise spending chart visible');
    
    const categories = await analyticsPage.getCategoryLabels();
    const expectedCategories = [
      'Food & Dining',
      'Fuel',
      'Shopping',
      'Travel',
      'Entertainment',
      'Utilities',
      'Healthcare',
      'Education',
      'Miscellaneous'
    ];
    expectedCategories.forEach(cat => {
      expect(categories).toContain(cat);
    });
    Logger.info('All 9 categories verified');
    
    const categoryData = await analyticsPage.getCategorySpendingData();
    expect(categoryData['Food & Dining']).toBe('₹8,500.00');
    expect(categoryData['Fuel']).toBe('₹3,200.00');
    expect(categoryData['Shopping']).toBe('₹12,000.00');
    Logger.info('Category amounts verified');
    
    const percentages = await analyticsPage.getCategoryPercentages();
    const totalPercentage = Object.values(percentages).reduce((sum, val) => sum + parseFloat(val), 0);
    expect(Math.round(totalPercentage)).toBe(100);
    Logger.info('Category percentages sum to 100%');
    
    const isInteractive = await analyticsPage.verifyCategoryChartInteractive();
    expect(isInteractive).toBe(true);
    Logger.info('Chart interactivity verified');
  });

  test('QE-10937 TS-002 TC-001 - Verify empty state message when no transactions', async ({ page }) => {
    Logger.info('Test Case: QE-10937 TS-002 TC-001');
    
    await loginPage.login('testuser_notransactions', 'Pass@123');
    Logger.info('Logged in with testuser_notransactions');
    
    await analyticsPage.navigateToAnalytics();
    
    const sectionVisible = await analyticsPage.isCategorySpendingSectionVisible();
    expect(sectionVisible).toBe(true);
    
    const emptyMessage = await analyticsPage.getCategoryEmptyStateMessage();
    expect(emptyMessage).toContain('No spending data available for the selected period');
    Logger.info('Empty state message verified');
    
    const emptyChartVisible = await analyticsPage.isEmptyChartVisible();
    expect(emptyChartVisible).toBe(true);
    Logger.info('Empty chart visualization verified');
    
    await analyticsPage.verifyNoJavaScriptErrors();
    Logger.info('No JavaScript errors present');
  });

  test('QE-10937 TS-003 TC-001 - Verify chart displays only categories with transactions', async ({ page }) => {
    Logger.info('Test Case: QE-10937 TS-003 TC-001');
    
    await loginPage.login('testuser_3categories', 'Pass@123');
    Logger.info('Logged in with testuser_3categories');
    
    await analyticsPage.navigateToAnalytics();
    
    const categories = await analyticsPage.getCategoryLabels();
    expect(categories).toContain('Food & Dining');
    expect(categories).toContain('Fuel');
    expect(categories).toContain('Shopping');
    expect(categories.length).toBeLessThanOrEqual(3);
    Logger.info('Only 3 categories with transactions displayed');
    
    const allCategories = await analyticsPage.getAllCategoryData();
    const emptyCategories = ['Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    emptyCategories.forEach(cat => {
      if (allCategories[cat]) {
        expect(allCategories[cat]).toBe('₹0.00');
      }
    });
    Logger.info('Empty categories excluded or shown as zero');
    
    expect(allCategories['Food & Dining']).toBe('₹10,000.00');
    expect(allCategories['Fuel']).toBe('₹4,000.00');
    expect(allCategories['Shopping']).toBe('₹6,000.00');
    Logger.info('Active category amounts verified');
    
    const percentages = await analyticsPage.getCategoryPercentages();
    expect(percentages['Food & Dining']).toBe('50%');
    expect(percentages['Fuel']).toBe('20%');
    expect(percentages['Shopping']).toBe('30%');
    Logger.info('Percentages verified: 50% + 20% + 30% = 100%');
  });
});

test.describe('Analytics - Monthly Spend Trend Analysis (QE-10939)', () => {
  let analyticsPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    analyticsPage = new AnalyticsPage(page);
    await loginPage.navigate();
    Logger.info('Navigated to login page');
  });

  test('QE-10939 TS-001 TC-001 - Verify monthly trend analysis displays 12 months with accurate data', async ({ page }) => {
    Logger.info('Test Case: QE-10939 TS-001 TC-001');
    
    await loginPage.login('testuser_12months', 'Pass@123');
    Logger.info('Logged in with testuser_12months');
    
    await analyticsPage.navigateToAnalytics();
    
    const trendSectionVisible = await analyticsPage.isTrendAnalysisSectionVisible();
    expect(trendSectionVisible).toBe(true);
    Logger.info('Monthly trend analysis section visible');
    
    const lineGraphVisible = await analyticsPage.isLineGraphVisible();
    expect(lineGraphVisible).toBe(true);
    Logger.info('Line graph visible');
    
    const months = await analyticsPage.getTrendMonthLabels();
    const expectedMonths = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    expect(months).toEqual(expectedMonths);
    Logger.info('All 12 months verified on X-axis');
    
    const yAxisFormat = await analyticsPage.verifyYAxisCurrencyFormat();
    expect(yAxisFormat).toBe(true);
    Logger.info('Y-axis currency format verified');
    
    const monthlyData = await analyticsPage.getMonthlySpendingData();
    expect(monthlyData['Jan']).toBe('₹25,000.00');
    expect(monthlyData['Feb']).toBe('₹18,000.00');
    expect(monthlyData['Mar']).toBe('₹30,000.00');
    Logger.info('Monthly spending data verified');
    
    const peakMonth = await analyticsPage.getPeakSpendingMonth();
    expect(peakMonth.month).toBe('Dec');
    expect(peakMonth.amount).toBe('₹45,000.00');
    const isPeakHighlighted = await analyticsPage.isPeakMonthHighlighted('Dec');
    expect(isPeakHighlighted).toBe(true);
    Logger.info('Peak month (December) highlighted');
    
    const isInteractive = await analyticsPage.verifyTrendGraphInteractive();
    expect(isInteractive).toBe(true);
    Logger.info('Graph interactivity verified');
  });

  test('QE-10939 TS-002 TC-001 - Verify insufficient data handling (less than 3 months)', async ({ page }) => {
    Logger.info('Test Case: QE-10939 TS-002 TC-001');
    
    await loginPage.login('testuser_2months', 'Pass@123');
    Logger.info('Logged in with testuser_2months');
    
    await analyticsPage.navigateToAnalytics();
    
    await analyticsPage.navigateToTrendAnalysis();
    
    const notificationMessage = await analyticsPage.getTrendAnalysisNotification();
    const validMessages = [
      'Insufficient data for trend analysis - minimum 3 months required',
      'Limited data available - trend analysis may not be accurate'
    ];
    const messageValid = validMessages.some(msg => notificationMessage.includes(msg));
    expect(messageValid).toBe(true);
    Logger.info(`Notification message verified: ${notificationMessage}`);
    
    const dataDisplayed = await analyticsPage.isTrendDataDisplayed();
    if (dataDisplayed) {
      const disclaimerVisible = await analyticsPage.isDisclaimerVisible();
      expect(disclaimerVisible).toBe(true);
      Logger.info('Data displayed with disclaimer');
    } else {
      const emptyStateVisible = await analyticsPage.isTrendEmptyStateVisible();
      expect(emptyStateVisible).toBe(true);
      Logger.info('Empty state displayed');
    }
  });

  test('QE-10939 TS-003 TC-001 - Verify seasonal spending variations are identified', async ({ page }) => {
    Logger.info('Test Case: QE-10939 TS-003 TC-001');
    
    await loginPage.login('testuser_seasonal', 'Pass@123');
    Logger.info('Logged in with testuser_seasonal');
    
    await analyticsPage.navigateToAnalytics();
    await analyticsPage.navigateToTrendAnalysis();
    
    const monthlyData = await analyticsPage.getMonthlySpendingData();
    expect(monthlyData['Dec']).toBe('₹45,000.00');
    expect(monthlyData['Feb']).toBe('₹12,000.00');
    Logger.info('High (Dec) and low (Feb) spending months verified');
    
    const increaseIndicators = await analyticsPage.getSpendingIncreaseIndicators();
    const novToDec = increaseIndicators.find(ind => ind.from === 'Nov' && ind.to === 'Dec');
    expect(novToDec).toBeTruthy();
    expect(novToDec.percentage).toBe('+50%');
    Logger.info('Spending increase indicator verified (Nov to Dec +50%)');
    
    const decreaseIndicators = await analyticsPage.getSpendingDecreaseIndicators();
    const janToFeb = decreaseIndicators.find(ind => ind.from === 'Jan' && ind.to === 'Feb');
    expect(janToFeb).toBeTruthy();
    expect(janToFeb.percentage).toBe('-52%');
    Logger.info('Spending decrease indicator verified (Jan to Feb -52%)');
    
    const insights = await analyticsPage.getSeasonalInsights();
    const holidayInsight = insights.find(ins => ins.includes('High spending in December') || ins.includes('holiday season'));
    expect(holidayInsight).toBeTruthy();
    Logger.info('Seasonal pattern identified: High spending in December (holiday season)');
  });
});
