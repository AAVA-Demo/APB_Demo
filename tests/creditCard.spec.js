const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { DashboardPage } = require('./pages/dashboard.page');
const { CardManagementPage } = require('./pages/cardManagement.page');
const { AnalyticsPage } = require('./pages/analytics.page');
const testData = require('../data/testData.json');
const logger = require('../utils/logger');

test.describe('Credit Card Analysis Dashboard - Complete Test Suite', () => {
  let loginPage;
  let dashboardPage;
  let cardManagementPage;
  let analyticsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);
    cardManagementPage = new CardManagementPage(page);
    analyticsPage = new AnalyticsPage(page);
    logger.info('Test setup completed');
  });

  test.describe('QE-10971 - Multiple Credit Card Display', () => {
    test('TC-001: Verify multiple credit cards display with masked numbers and accurate balances within 500ms', async ({ page }) => {
      logger.info('Starting test: QE-10971 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      await expect(loginPage.getAuthToken()).toBeTruthy();
      logger.info('Step 1: User authenticated successfully');
      
      const startTime = Date.now();
      await cardManagementPage.navigate();
      await expect(page).toHaveURL(/\/cards/);
      logger.info('Step 2: Navigated to card management interface');
      
      await expect(cardManagementPage.cardList).toBeVisible();
      const cardCount = await cardManagementPage.getCardCount();
      expect(cardCount).toBe(5);
      logger.info('Step 3: Verified 5 cards are displayed');
      
      const maskedNumbers = await cardManagementPage.getAllMaskedCardNumbers();
      maskedNumbers.forEach((number, index) => {
        expect(number).toMatch(/\*{4}\s\*{4}\s\*{4}\s\d{4}/);
        logger.info(`Step 4: Card ${index + 1} number is properly masked: ${number}`);
      });
      
      const availableCredits = await cardManagementPage.getAllAvailableCredits();
      const expectedCredits = [5000, 3500, 7200, 2800, 10000];
      availableCredits.forEach((credit, index) => {
        expect(credit).toBe(expectedCredits[index]);
        logger.info(`Step 5: Card ${index + 1} available credit verified: $${credit}`);
      });
      
      const creditLimits = await cardManagementPage.getAllCreditLimits();
      const expectedLimits = [10000, 5000, 15000, 5000, 20000];
      creditLimits.forEach((limit, index) => {
        expect(limit).toBe(expectedLimits[index]);
        logger.info(`Step 6: Card ${index + 1} credit limit verified: $${limit}`);
      });
      
      const loadTime = Date.now() - startTime;
      expect(loadTime).toBeLessThan(500);
      logger.info(`Step 7: Page load time verified: ${loadTime}ms (threshold: 500ms)`);
    });

    test('TC-002: Verify error handling when backend service is unavailable without exposing sensitive data', async ({ page }) => {
      logger.info('Starting test: QE-10971 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await page.route('**/api/cards', route => route.abort('failed'));
      logger.info('Step 2: Simulated backend service unavailability');
      
      await cardManagementPage.navigate();
      logger.info('Step 3: Navigated to card management interface');
      
      await expect(cardManagementPage.errorMessage).toBeVisible();
      const errorText = await cardManagementPage.getErrorMessageText();
      expect(errorText).toContain('Failed to load credit cards. Please try again.');
      logger.info('Step 4: Error message displayed correctly');
      
      const pageContent = await page.content();
      expect(pageContent).not.toMatch(/\d{4}\s\d{4}\s\d{4}\s\d{4}/);
      expect(pageContent).not.toMatch(/CVV|\d{3}/);
      logger.info('Step 5: No sensitive data exposed in error response');
      
      const cardCount = await cardManagementPage.getCardCount();
      expect(cardCount).toBe(0);
      logger.info('Step 6: No partial or stale card data displayed');
    });

    test('TC-003: Verify visual differentiation between active and inactive cards with accurate balances', async ({ page }) => {
      logger.info('Starting test: QE-10971 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await cardManagementPage.navigate();
      logger.info('Step 2: Navigated to card management interface');
      
      const cardCount = await cardManagementPage.getCardCount();
      expect(cardCount).toBe(5);
      logger.info('Step 3: All 5 cards displayed');
      
      const activeCards = await cardManagementPage.getActiveCards();
      expect(activeCards.length).toBe(3);
      for (const card of activeCards) {
        await expect(card).toHaveClass(/active|highlighted/);
      }
      logger.info('Step 4: Active cards visually highlighted');
      
      const inactiveCards = await cardManagementPage.getInactiveCards();
      expect(inactiveCards.length).toBe(2);
      for (const card of inactiveCards) {
        await expect(card).toHaveClass(/inactive|grayed/);
      }
      logger.info('Step 5: Inactive cards visually grayed out');
      
      const activeBalances = await cardManagementPage.getActiveCardBalances();
      expect(activeBalances[0]).toEqual({ available: 5000, limit: 10000 });
      expect(activeBalances[1]).toEqual({ available: 3500, limit: 5000 });
      expect(activeBalances[2]).toEqual({ available: 7200, limit: 15000 });
      logger.info('Step 6: Active card balances verified');
      
      const inactiveBalances = await cardManagementPage.getInactiveCardBalances();
      expect(inactiveBalances[0]).toEqual({ available: 2800, limit: 5000, status: 'Inactive' });
      expect(inactiveBalances[1]).toEqual({ available: 10000, limit: 20000, status: 'Inactive' });
      logger.info('Step 7: Inactive card balances verified');
    });
  });

  test.describe('QE-10970 - Card-wise Spending Analysis', () => {
    test('TC-001: Verify card-wise spending comparison with accurate category-level details for 3 cards', async ({ page }) => {
      logger.info('Starting test: QE-10970 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await cardManagementPage.navigateToComparison();
      await expect(page).toHaveURL(/\/cards\/comparison/);
      logger.info('Step 2: Navigated to card comparison page');
      
      const comparisonCards = await cardManagementPage.getComparisonCardCount();
      expect(comparisonCards).toBe(3);
      logger.info('Step 3: 3 cards visible in comparison chart');
      
      const cardASpending = await cardManagementPage.getCardSpendingByCategory('Card A');
      expect(cardASpending.Shopping).toBe(1000);
      expect(cardASpending.total).toBe(1000);
      logger.info('Step 4: Card A spending breakdown verified');
      
      const cardBSpending = await cardManagementPage.getCardSpendingByCategory('Card B');
      expect(cardBSpending.Fuel).toBe(500);
      expect(cardBSpending.total).toBe(500);
      logger.info('Step 5: Card B spending breakdown verified');
      
      const cardCSpending = await cardManagementPage.getCardSpendingByCategory('Card C');
      expect(cardCSpending['Food & Dining']).toBe(800);
      expect(cardCSpending.total).toBe(800);
      logger.info('Step 6: Card C spending breakdown verified');
      
      const totalSpends = await cardManagementPage.getAllCardTotalSpends();
      expect(totalSpends).toEqual([1000, 500, 800]);
      logger.info('Step 7: Total spend per card verified');
    });

    test('TC-002: Verify error handling when transaction categorization service fails', async ({ page }) => {
      logger.info('Starting test: QE-10970 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await page.route('**/api/transactions/card/**', route => route.fulfill({ status: 500 }));
      logger.info('Step 2: Simulated categorization service failure');
      
      await cardManagementPage.navigateToComparison();
      logger.info('Step 3: Navigated to card comparison view');
      
      await expect(cardManagementPage.errorMessage).toBeVisible();
      const errorText = await cardManagementPage.getErrorMessageText();
      expect(errorText).toContain('Unable to load spending analysis. Category data unavailable.');
      logger.info('Step 4: Error message displayed correctly');
      
      const chartState = await cardManagementPage.getComparisonChartState();
      expect(chartState).toMatch(/empty|error/);
      logger.info('Step 5: No incomplete or misleading data displayed');
      
      await cardManagementPage.clickBackToCardList();
      await expect(page).toHaveURL(/\/cards$/);
      logger.info('Step 6: Card list still accessible');
    });

    test('TC-003: Verify uneven spending distribution display with accurate transaction counts and category breakdowns', async ({ page }) => {
      logger.info('Starting test: QE-10970 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await cardManagementPage.navigateToComparison();
      logger.info('Step 2: Navigated to card comparison view');
      
      const cardADetails = await cardManagementPage.getCardComparisonDetails('Card A');
      expect(cardADetails.transactionCount).toBe(10);
      expect(cardADetails.totalSpend).toBe(2000);
      expect(cardADetails.categoryCount).toBe(5);
      logger.info('Step 3: Card A details verified');
      
      const cardBDetails = await cardManagementPage.getCardComparisonDetails('Card B');
      expect(cardBDetails.transactionCount).toBe(2);
      expect(cardBDetails.totalSpend).toBe(200);
      expect(cardBDetails.categoryCount).toBe(1);
      logger.info('Step 4: Card B details verified');
      
      const cardCDetails = await cardManagementPage.getCardComparisonDetails('Card C');
      expect(cardCDetails.transactionCount).toBe(0);
      expect(cardCDetails.totalSpend).toBe(0);
      expect(cardCDetails.categoryCount).toBe(0);
      logger.info('Step 5: Card C details verified (zero spending)');
      
      const chartRepresentation = await cardManagementPage.getComparisonChartData();
      expect(chartRepresentation).toEqual([2000, 200, 0]);
      logger.info('Step 6: Comparison chart accurately represents all 3 cards');
    });
  });

  test.describe('QE-10969 - Category-wise Spending Visualization', () => {
    test('TC-001: Verify complete category spending visualization with accurate amounts and percentages for all 9 categories', async ({ page }) => {
      logger.info('Starting test: QE-10969 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigate();
      await expect(page).toHaveURL(/\/analytics/);
      logger.info('Step 2: Navigated to analytics dashboard');
      
      await expect(analyticsPage.pieChart).toBeVisible();
      logger.info('Step 3: Pie chart displayed');
      
      const categories = await analyticsPage.getCategoryCount();
      expect(categories).toBe(9);
      const categoryNames = await analyticsPage.getAllCategoryNames();
      expect(categoryNames).toEqual(['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous']);
      logger.info('Step 4: All 9 categories represented');
      
      const amounts = await analyticsPage.getCategoryAmounts();
      expect(amounts['Food & Dining']).toBe(500);
      expect(amounts['Fuel']).toBe(200);
      expect(amounts['Shopping']).toBe(800);
      expect(amounts['Travel']).toBe(1000);
      expect(amounts['Entertainment']).toBe(150);
      expect(amounts['Utilities']).toBe(300);
      expect(amounts['Healthcare']).toBe(250);
      expect(amounts['Education']).toBe(400);
      expect(amounts['Miscellaneous']).toBe(100);
      logger.info('Step 5: Accurate spending amounts verified');
      
      const percentages = await analyticsPage.getCategoryPercentages();
      expect(percentages['Food & Dining']).toBeCloseTo(13.51, 1);
      expect(percentages['Fuel']).toBeCloseTo(5.41, 1);
      expect(percentages['Shopping']).toBeCloseTo(21.62, 1);
      expect(percentages['Travel']).toBeCloseTo(27.03, 1);
      expect(percentages['Entertainment']).toBeCloseTo(4.05, 1);
      expect(percentages['Utilities']).toBeCloseTo(8.11, 1);
      expect(percentages['Healthcare']).toBeCloseTo(6.76, 1);
      expect(percentages['Education']).toBeCloseTo(10.81, 1);
      expect(percentages['Miscellaneous']).toBeCloseTo(2.70, 1);
      logger.info('Step 6: Percentage breakdowns verified');
      
      const totalPercentage = Object.values(percentages).reduce((sum, val) => sum + val, 0);
      expect(totalPercentage).toBeCloseTo(100, 0);
      logger.info('Step 7: Sum of percentages equals 100%');
    });

    test('TC-002: Verify empty data set handling with appropriate message and no errors', async ({ page }) => {
      logger.info('Starting test: QE-10969 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.newUser.username, testData.users.newUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigate();
      logger.info('Step 2: Navigated to analytics dashboard');
      
      await expect(analyticsPage.emptyChart).toBeVisible();
      const segments = await analyticsPage.getChartSegmentCount();
      expect(segments).toBe(0);
      logger.info('Step 3: Empty chart displayed');
      
      await expect(analyticsPage.emptyMessage).toBeVisible();
      const messageText = await analyticsPage.getEmptyMessageText();
      expect(messageText).toContain('No spending data available for the selected period');
      logger.info('Step 4: Appropriate message displayed');
      
      const consoleErrors = [];
      page.on('console', msg => { if (msg.type() === 'error') consoleErrors.push(msg.text()); });
      await page.waitForTimeout(1000);
      expect(consoleErrors.length).toBe(0);
      logger.info('Step 5: No JavaScript errors thrown');
      
      const hasPlaceholderData = await analyticsPage.hasPlaceholderData();
      expect(hasPlaceholderData).toBe(false);
      logger.info('Step 6: No incorrect visualizations displayed');
    });

    test('TC-003: Verify partial category data display with accurate amounts and percentages for 3 categories', async ({ page }) => {
      logger.info('Starting test: QE-10969 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigate();
      logger.info('Step 2: Navigated to analytics dashboard');
      
      const displayedCategories = await analyticsPage.getCategoryCount();
      expect(displayedCategories).toBe(3);
      logger.info('Step 3: Only 3 categories displayed');
      
      const foodDining = await analyticsPage.getCategoryData('Food & Dining');
      expect(foodDining.amount).toBe(500);
      expect(foodDining.percentage).toBe(50);
      logger.info('Step 4: Food & Dining verified');
      
      const fuel = await analyticsPage.getCategoryData('Fuel');
      expect(fuel.amount).toBe(200);
      expect(fuel.percentage).toBe(20);
      logger.info('Step 5: Fuel verified');
      
      const shopping = await analyticsPage.getCategoryData('Shopping');
      expect(shopping.amount).toBe(300);
      expect(shopping.percentage).toBe(30);
      logger.info('Step 6: Shopping verified');
      
      const otherCategories = await analyticsPage.getOtherCategoriesDisplay();
      expect(otherCategories.every(cat => cat.amount === 0 || !cat.displayed)).toBe(true);
      logger.info('Step 7: Other categories not shown or shown as $0');
    });
  });

  test.describe('QE-10968 - Monthly Spend Trend Analysis', () => {
    test('TC-001: Verify complete 12-month trend analysis with accurate monthly totals and trend indicators', async ({ page }) => {
      logger.info('Starting test: QE-10968 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigateToMonthlyTrends();
      logger.info('Step 2: Navigated to monthly trend analysis');
      
      await expect(analyticsPage.lineGraph).toBeVisible();
      const dataPoints = await analyticsPage.getDataPointCount();
      expect(dataPoints).toBe(12);
      logger.info('Step 3: Line graph with 12 data points displayed');
      
      const monthlyTotals = await analyticsPage.getMonthlyTotals();
      expect(monthlyTotals).toEqual([2000, 2500, 2200, 2800, 3000, 2700, 3200, 2900, 3100, 2600, 2400, 5000]);
      logger.info('Step 4: Accurate monthly totals verified');
      
      const trendIndicators = await analyticsPage.getTrendIndicators();
      expect(trendIndicators).toEqual(['↑', '↓', '↑', '↑', '↓', '↑', '↓', '↑', '↓', '↓', '↑']);
      logger.info('Step 5: Trend indicators verified');
      
      await analyticsPage.hoverOverDataPoint(0);
      const tooltip = await analyticsPage.getTooltipText();
      expect(tooltip).toContain('January');
      expect(tooltip).toContain('2000');
      logger.info('Step 6: Graph interactivity verified');
    });

    test('TC-002: Verify incomplete historical data handling with appropriate notification', async ({ page }) => {
      logger.info('Starting test: QE-10968 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.newUser.username, testData.users.newUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigateToMonthlyTrends();
      logger.info('Step 2: Navigated to monthly trend analysis');
      
      const dataPoints = await analyticsPage.getDataPointCount();
      expect(dataPoints).toBe(3);
      logger.info('Step 3: Only 3 data points displayed');
      
      await expect(analyticsPage.limitedDataNotification).toBeVisible();
      const notificationText = await analyticsPage.getNotificationText();
      expect(notificationText).toContain('Limited data available - showing 3 of 12 months');
      logger.info('Step 4: Notification message displayed');
      
      const hasExtrapolatedData = await analyticsPage.hasExtrapolatedData();
      expect(hasExtrapolatedData).toBe(false);
      logger.info('Step 5: No extrapolated or fabricated data');
      
      const xAxisLabels = await analyticsPage.getXAxisLabels();
      expect(xAxisLabels).toEqual(['Jan', 'Feb', 'Mar']);
      logger.info('Step 6: X-axis shows only months with data');
    });

    test('TC-003: Verify fluctuating spending pattern visualization with hover tooltips and highlighted extremes', async ({ page }) => {
      logger.info('Starting test: QE-10968 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await analyticsPage.navigateToMonthlyTrends();
      logger.info('Step 2: Navigated to monthly trend analysis');
      
      const spendingPattern = await analyticsPage.getSpendingPattern();
      expect(spendingPattern).toEqual([5000, 1000, 2500]);
      logger.info('Step 3: Fluctuating spending pattern displayed');
      
      await analyticsPage.hoverOverDataPoint(0);
      let tooltip = await analyticsPage.getTooltipText();
      expect(tooltip).toBe('December: $5000.00');
      
      await analyticsPage.hoverOverDataPoint(1);
      tooltip = await analyticsPage.getTooltipText();
      expect(tooltip).toBe('January: $1000.00');
      
      await analyticsPage.hoverOverDataPoint(2);
      tooltip = await analyticsPage.getTooltipText();
      expect(tooltip).toBe('February: $2500.00');
      logger.info('Step 4: Hover tooltips verified');
      
      const highestMonth = await analyticsPage.getHighlightedHighMonth();
      expect(highestMonth.month).toBe('December');
      expect(highestMonth.amount).toBe(5000);
      logger.info('Step 5: Highest spending month highlighted');
      
      const lowestMonth = await analyticsPage.getHighlightedLowMonth();
      expect(lowestMonth.month).toBe('January');
      expect(lowestMonth.amount).toBe(1000);
      logger.info('Step 6: Lowest spending month highlighted');
      
      const trendVisualization = await analyticsPage.getTrendVisualization();
      expect(trendVisualization).toMatch(/high.*low.*moderate/);
      logger.info('Step 7: Graph accurately represents fluctuations');
    });
  });

  test.describe('QE-10967 - Real-time Credit Availability Tracking', () => {
    test('TC-001: Verify real-time credit update after single transaction within 30 seconds with timestamp', async ({ page }) => {
      logger.info('Starting test: QE-10967 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await dashboardPage.navigate();
      const initialCredit = await dashboardPage.getAvailableCredit();
      expect(initialCredit).toBe(5000);
      logger.info('Step 2: Dashboard loaded with initial credit');
      
      await dashboardPage.simulateTransaction(500, '1234');
      logger.info('Step 3: $500 transaction completed');
      
      await page.waitForTimeout(5000);
      await dashboardPage.refresh();
      logger.info('Step 4: Dashboard refreshed within 30 seconds');
      
      const updatedCredit = await dashboardPage.getAvailableCredit();
      expect(updatedCredit).toBe(4500);
      logger.info('Step 5: Available credit updated to $4500');
      
      const timestamp = await dashboardPage.getLastUpdateTimestamp();
      expect(timestamp).toMatch(/\d{4}-\d{2}-\d{2}\s\d{2}:\d{2}:\d{2}/);
      logger.info(`Step 6: Timestamp displayed: ${timestamp}`);
    });

    test('TC-002: Verify delayed data update warning when transaction processing exceeds 30 seconds', async ({ page }) => {
      logger.info('Starting test: QE-10967 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await dashboardPage.navigate();
      const initialCredit = await dashboardPage.getAvailableCredit();
      expect(initialCredit).toBe(5000);
      logger.info('Step 2: Dashboard loaded');
      
      await dashboardPage.simulateDelayedTransaction(500, 35000);
      logger.info('Step 3: Transaction with 35-second delay submitted');
      
      await page.waitForTimeout(35000);
      await dashboardPage.refresh();
      logger.info('Step 4: Dashboard refreshed after 35 seconds');
      
      const credit = await dashboardPage.getAvailableCredit();
      expect(credit).toBe(5000);
      logger.info('Step 5: Available credit unchanged');
      
      await expect(dashboardPage.warningIndicator).toBeVisible();
      const warningText = await dashboardPage.getWarningText();
      expect(warningText).toContain('Data may not reflect recent transactions');
      logger.info('Step 6: Warning indicator displayed');
    });

    test('TC-003: Verify simultaneous multi-card transaction updates with accurate per-card calculations', async ({ page }) => {
      logger.info('Starting test: QE-10967 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await dashboardPage.navigate();
      const cardACredit = await dashboardPage.getCardAvailableCredit('Card A');
      const cardBCredit = await dashboardPage.getCardAvailableCredit('Card B');
      expect(cardACredit).toBe(5000);
      expect(cardBCredit).toBe(3000);
      logger.info('Step 2: Dashboard loaded with both card credits');
      
      await Promise.all([
        dashboardPage.simulateTransaction(200, 'Card A'),
        dashboardPage.simulateTransaction(300, 'Card B')
      ]);
      logger.info('Step 3: Simultaneous transactions completed');
      
      await page.waitForTimeout(5000);
      await dashboardPage.refresh();
      logger.info('Step 4: Dashboard refreshed within 30 seconds');
      
      const updatedCardACredit = await dashboardPage.getCardAvailableCredit('Card A');
      expect(updatedCardACredit).toBe(4800);
      logger.info('Step 5: Card A credit updated to $4800');
      
      const updatedCardBCredit = await dashboardPage.getCardAvailableCredit('Card B');
      expect(updatedCardBCredit).toBe(2700);
      logger.info('Step 6: Card B credit updated to $2700');
      
      expect(updatedCardACredit).toBe(4800);
      expect(updatedCardBCredit).toBe(2700);
      logger.info('Step 7: Per-card calculations verified as independent');
    });
  });

  test.describe('QE-10966 - Consolidated Financial Metrics Dashboard', () => {
    test('TC-001: Verify consolidated KPI display with accurate calculations across all cards within 2 seconds', async ({ page }) => {
      logger.info('Starting test: QE-10966 TS-001 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      const startTime = Date.now();
      await dashboardPage.navigate();
      await expect(page).toHaveURL(/\/dashboard/);
      logger.info('Step 2: Dashboard page loaded');
      
      const loadTime = Date.now() - startTime;
      expect(loadTime).toBeLessThan(2000);
      logger.info(`Step 3: Dashboard loaded in ${loadTime}ms`);
      
      const monthlySpend = await dashboardPage.getMonthlySpend();
      expect(monthlySpend).toBe(3500);
      logger.info('Step 4: Monthly spending KPI verified');
      
      const totalCreditLimit = await dashboardPage.getTotalCreditLimit();
      expect(totalCreditLimit).toBe(30000);
      logger.info('Step 5: Total credit limit KPI verified');
      
      const availableCredit = await dashboardPage.getAvailableCredit();
      expect(availableCredit).toBe(18500);
      logger.info('Step 6: Available credit KPI verified');
      
      const outstandingAmount = await dashboardPage.getOutstandingAmount();
      expect(outstandingAmount).toBe(11500);
      logger.info('Step 7: Outstanding amounts KPI verified');
      
      expect(totalCreditLimit - availableCredit).toBe(outstandingAmount);
      logger.info('Step 8: KPI calculations mathematically correct');
    });

    test('TC-002: Verify incomplete data handling with default values and warning indicator', async ({ page }) => {
      logger.info('Starting test: QE-10966 TS-002 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await page.route('**/api/cards/summary', route => route.fulfill({
        status: 200,
        body: JSON.stringify({
          totalCreditLimit: 30000,
          availableCredit: 18500,
          outstandingAmount: 11500,
          monthlySpend: null
        })
      }));
      logger.info('Step 2: Simulated incomplete data response');
      
      await dashboardPage.navigate();
      logger.info('Step 3: Dashboard loaded with partial data');
      
      const monthlySpend = await dashboardPage.getMonthlySpend();
      expect(monthlySpend).toBe(0);
      logger.info('Step 4: Monthly spending shows default $0.00');
      
      const totalCreditLimit = await dashboardPage.getTotalCreditLimit();
      const availableCredit = await dashboardPage.getAvailableCredit();
      const outstandingAmount = await dashboardPage.getOutstandingAmount();
      expect(totalCreditLimit).toBe(30000);
      expect(availableCredit).toBe(18500);
      expect(outstandingAmount).toBe(11500);
      logger.info('Step 5: Other KPIs display correctly');
      
      await expect(dashboardPage.warningIndicator).toBeVisible();
      const warningText = await dashboardPage.getWarningText();
      expect(warningText).toContain('Some data may be unavailable');
      logger.info('Step 6: Warning indicator displayed');
    });

    test('TC-003: Verify real-time KPI update after recent transaction with accurate calculations', async ({ page }) => {
      logger.info('Starting test: QE-10966 TS-003 TC-001');
      
      await loginPage.navigate();
      await loginPage.login(testData.users.testUser.username, testData.users.testUser.password);
      logger.info('Step 1: User authenticated');
      
      await dashboardPage.navigate();
      const initialAvailableCredit = await dashboardPage.getAvailableCredit();
      const initialOutstanding = await dashboardPage.getOutstandingAmount();
      expect(initialAvailableCredit).toBe(18500);
      expect(initialOutstanding).toBe(11500);
      logger.info('Step 2: Dashboard loaded with initial KPIs');
      
      await dashboardPage.simulateTransaction(500, '1234');
      logger.info('Step 3: $500 transaction completed');
      
      await page.waitForTimeout(5000);
      await dashboardPage.refresh();
      logger.info('Step 4: Dashboard refreshed within 30 seconds');
      
      const updatedAvailableCredit = await dashboardPage.getAvailableCredit();
      expect(updatedAvailableCredit).toBe(18000);
      logger.info('Step 5: Available credit reduced by $500');
      
      const updatedOutstanding = await dashboardPage.getOutstandingAmount();
      expect(updatedOutstanding).toBe(12000);
      logger.info('Step 6: Outstanding amount increased by $500');
      
      const updatedMonthlySpend = await dashboardPage.getMonthlySpend();
      expect(updatedMonthlySpend).toBe(4000);
      logger.info('Step 7: Monthly spending increased by $500');
      
      const totalCreditLimit = await dashboardPage.getTotalCreditLimit();
      expect(totalCreditLimit).toBe(30000);
      logger.info('Step 8: Total credit limit unchanged');
    });
  });
});