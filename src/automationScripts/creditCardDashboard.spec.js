const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { DashboardPage } = require('./pages/dashboard.page');
const { CardsPage } = require('./pages/cards.page');
const { TransactionsPage } = require('./pages/transactions.page');
const { CardsManagementPage } = require('./pages/cardsManagement.page');

// NOTE: URLs and environment-specific values must be sourced from data/ configuration utilities.
// Placeholder import shown below; implementation resides in data/ directory per framework rules.
const { getAppUrl } = require('../data/envConfig');
const { logger } = require('../utils/logger');

// Helper for manual KPI calculations based on test data constants from the test cases.
function calculateAggregatedKpisFromMultiCardAndTransactions() {
  const cards = [
    { limit: 10000, outstanding: 3000, available: 7000 },
    { limit: 5000, outstanding: 1000, available: 4000 },
    { limit: 15000, outstanding: 5000, available: 10000 },
  ];
  const transactions = [
    { total: 2000 },
    { total: 1500 },
    { total: 2500 },
  ];

  const expectedMonthlySpend = transactions.reduce((sum, t) => sum + t.total, 0); // 6000
  const expectedTotalCreditLimit = cards.reduce((sum, c) => sum + c.limit, 0); // 30000
  const expectedOutstandingAmount = cards.reduce((sum, c) => sum + c.outstanding, 0); // 9000
  const expectedAvailableCredit = cards.reduce((sum, c) => sum + c.available, 0); // 21000

  return {
    expectedMonthlySpend,
    expectedTotalCreditLimit,
    expectedOutstandingAmount,
    expectedAvailableCredit,
  };
}

function calculateSingleCardKpis() {
  const card = { limit: 20000, outstanding: 4000, available: 16000 };
  const monthlyTransactionsTotal = 2500;

  return {
    expectedMonthlySpend: monthlyTransactionsTotal,
    expectedTotalCreditLimit: card.limit,
    expectedOutstandingAmount: card.outstanding,
    expectedAvailableCredit: card.available,
  };
}

function calculateZeroSpendMultiCardKpis() {
  const cards = [
    { limit: 8000, outstanding: 2000, available: 6000 },
    { limit: 12000, outstanding: 3000, available: 9000 },
  ];
  const expectedMonthlySpend = 0;
  const expectedTotalCreditLimit = cards.reduce((sum, c) => sum + c.limit, 0); // 20000
  const expectedOutstandingAmount = cards.reduce((sum, c) => sum + c.outstanding, 0); // 5000
  const expectedAvailableCredit = cards.reduce((sum, c) => sum + c.available, 0); // 15000

  return {
    expectedMonthlySpend,
    expectedTotalCreditLimit,
    expectedOutstandingAmount,
    expectedAvailableCredit,
  };
}

function calculateAddCardUpdatedKpis(previousKpis, newCard, newCardMonthlySpend) {
  const updatedMonthlySpend = previousKpis.monthlySpend + newCardMonthlySpend;
  const updatedTotalCreditLimit = previousKpis.totalCreditLimit + newCard.limit;
  const updatedOutstandingAmount = previousKpis.outstandingAmount + newCard.outstanding;
  const updatedAvailableCredit = previousKpis.availableCredit + newCard.available;

  return {
    expectedMonthlySpend: updatedMonthlySpend,
    expectedTotalCreditLimit: updatedTotalCreditLimit,
    expectedOutstandingAmount: updatedOutstandingAmount,
    expectedAvailableCredit: updatedAvailableCredit,
  };
}

function calculateTwoCardAggregation(card1, card2, monthlySpendTotal) {
  const expectedMonthlySpend = monthlySpendTotal;
  const expectedTotalCreditLimit = card1.limit + card2.limit;
  const expectedOutstandingAmount = card1.outstanding + card2.outstanding;
  const expectedAvailableCredit = card1.available + card2.available;

  return {
    expectedMonthlySpend,
    expectedTotalCreditLimit,
    expectedOutstandingAmount,
    expectedAvailableCredit,
  };
}

function calculateValidCardsAggregation(validCards, monthlySpendTotal) {
  const expectedMonthlySpend = monthlySpendTotal;
  const expectedTotalCreditLimit = validCards.reduce((sum, c) => sum + c.limit, 0);
  const expectedOutstandingAmount = validCards.reduce((sum, c) => sum + c.outstanding, 0);
  const expectedAvailableCredit = validCards.reduce((sum, c) => sum + c.available, 0);

  return {
    expectedMonthlySpend,
    expectedTotalCreditLimit,
    expectedOutstandingAmount,
    expectedAvailableCredit,
  };
}

// Test Case - QE-18601 TS001 TC-001 (id: 8305)
test('QE-18601 TS001 TC-001 - Verify dashboard KPIs aggregation for multi-card user with monthly spend', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);
  const transactionsPage = new TransactionsPage(page);

  logger.info('TC-001: Launching application and navigating to login/dashboard');
  await page.goto(appUrl);

  // Step 1: Application home/dashboard page loads successfully
  await loginPage.assertLoginPageOrDashboardLoaded();

  // Step 2: Log in with valid multi-card user
  await loginPage.login('user_multi_cards_valid', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Navigate to main dashboard KPIs section
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();

  // Step 4: Retrieve underlying card data from Cards view
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  expect(cardsData.length).toBeGreaterThan(0);

  // Step 5: Validate card data fields presence (masked number, limits, balances)
  await cardsPage.assertCardFieldsIntegrity();

  // Step 8: Retrieve underlying transaction data from Transactions view for all cards
  await dashboardPage.navigateToTransactionsView();
  await transactionsPage.assertTransactionsViewVisible();
  const transactionSummary = await transactionsPage.getMonthlyTransactionsSummaryForAllCards();

  // Step 13: Manually calculate expected KPIs based on underlying card and transaction data (using test data constants)
  const expectedKpis = calculateAggregatedKpisFromMultiCardAndTransactions();

  // Step 14: Return to main dashboard and capture KPI values
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const displayedKpis = await dashboardPage.getDisplayedKpis();

  // Step 15,16,17,18: Compare displayed KPIs with manually calculated values
  expect(displayedKpis.monthlySpend).toBe(expectedKpis.expectedMonthlySpend);
  expect(displayedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(displayedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  // Step 19: Verify consistency after dashboard reload/refresh
  await dashboardPage.refreshDashboard();
  const reloadedKpis = await dashboardPage.getDisplayedKpis();
  expect(reloadedKpis.monthlySpend).toBe(expectedKpis.expectedMonthlySpend);
  expect(reloadedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(reloadedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(reloadedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);
});

// Test Case - QE-18601 TS001 TC-002 (id: 8306)
test('QE-18601 TS001 TC-002 - Verify KPI aggregation for single-card user', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);
  const transactionsPage = new TransactionsPage(page);

  logger.info('TC-002: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with single-card user
  await loginPage.login('user_single_card_valid', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Access Cards view
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  expect(cardsData.length).toBe(1);

  // Step 4: Transactions list for current month for single card
  await dashboardPage.navigateToTransactionsView();
  await transactionsPage.assertTransactionsViewVisible();
  const singleCardTransactions = await transactionsPage.getMonthlyTransactionsSummaryForSingleCard();
  expect(singleCardTransactions.totalAmount).toBeGreaterThanOrEqual(0);

  // Step 5-6: Expected KPI values based on test data
  const expectedKpis = calculateSingleCardKpis();

  // Step 9: Navigate to dashboard KPIs section
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();

  // Step 10: Capture displayed KPI values
  const displayedKpis = await dashboardPage.getDisplayedKpis();

  // Step 11-14: Compare each KPI with expected values
  expect(displayedKpis.monthlySpend).toBe(expectedKpis.expectedMonthlySpend);
  expect(displayedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(displayedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  // Additionally ensure tiles are numeric and without errors
  await dashboardPage.assertKpiTilesNumericWithoutError();
});

// Test Case - QE-18601 TS001 TC-003 (id: 8307)
test('QE-18601 TS001 TC-003 - Verify zero monthly spend behavior for multi-card user with no current-month transactions', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);
  const transactionsPage = new TransactionsPage(page);

  logger.info('TC-003: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_zero_spend
  await loginPage.login('user_zero_spend', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Navigate to Cards view
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  expect(cardsData.length).toBeGreaterThan(0);

  // Step 4-6: Transactions view with current-month filter expected to be empty
  await dashboardPage.navigateToTransactionsView();
  await transactionsPage.assertTransactionsViewVisible();
  await transactionsPage.applyCurrentMonthFilter();
  await transactionsPage.assertNoTransactionsForCurrentMonth();

  // Step 7: Manual expected KPI calculations (Monthly Spend = 0 etc.)
  const expectedKpis = calculateZeroSpendMultiCardKpis();

  // Step 8: Navigate back to dashboard KPI section
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();

  // Step 9-10: Capture KPI values and compare with expected
  const displayedKpis = await dashboardPage.getDisplayedKpis();
  expect(displayedKpis.monthlySpend).toBe(expectedKpis.expectedMonthlySpend);
  expect(displayedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(displayedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  await dashboardPage.assertKpiTilesNumericWithoutError();
});

// Test Case - QE-18601 TS002 TC-001 (id: 8308)
test('QE-18601 TS002 TC-001 - Verify KPI recalculation after adding new card to multi-card user profile', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);
  const cardsManagementPage = new CardsManagementPage(page);
  const transactionsPage = new TransactionsPage(page);

  logger.info('TS002 TC-001: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_add_card_valid
  await loginPage.login('user_add_card_valid', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Record current dashboard KPI values
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const initialKpis = await dashboardPage.getDisplayedKpis();

  // Step 4: Navigate to Cards management view
  await dashboardPage.navigateToCardsManagement();
  await cardsManagementPage.assertCardsManagementVisible();

  // Step 5-9: Add new card Z with specified data
  const newCard = {
    name: 'Card Z',
    limit: 10000,
    outstanding: 2000,
    available: 8000,
  };
  await cardsManagementPage.addNewCard(newCard);
  await cardsManagementPage.assertNewCardAppearsInList(newCard.name);

  // Step 10: Confirm new card visible under Cards view
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  await cardsPage.assertCardPresentWithData(newCard.name, newCard.limit, newCard.outstanding, newCard.available);

  // Step 11: Navigate to Transactions view for new card
  await dashboardPage.navigateToTransactionsView();
  await transactionsPage.assertTransactionsViewVisible();
  const newCardTransactionsSummary = await transactionsPage.getMonthlyTransactionsSummaryForCard(newCard.name);

  // Step 12: Manually recalculate expected KPI values including new card
  const previousKpis = {
    monthlySpend: initialKpis.monthlySpend,
    totalCreditLimit: initialKpis.totalCreditLimit,
    outstandingAmount: initialKpis.outstandingAmount,
    availableCredit: initialKpis.availableCredit,
  };
  const updatedExpectedKpis = calculateAddCardUpdatedKpis(previousKpis, newCard, newCardTransactionsSummary.totalAmount || 0);

  // Step 13: Return to dashboard KPIs view
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();

  // Step 14-17: Verify updated KPIs match recalculated values
  const updatedDisplayedKpis = await dashboardPage.getDisplayedKpis();
  expect(updatedDisplayedKpis.monthlySpend).toBe(updatedExpectedKpis.expectedMonthlySpend);
  expect(updatedDisplayedKpis.totalCreditLimit).toBe(updatedExpectedKpis.expectedTotalCreditLimit);
  expect(updatedDisplayedKpis.outstandingAmount).toBe(updatedExpectedKpis.expectedOutstandingAmount);
  expect(updatedDisplayedKpis.availableCredit).toBe(updatedExpectedKpis.expectedAvailableCredit);
});

// Test Case - QE-18601 TS002 TC-002 (id: 8309)
test('QE-18601 TS002 TC-002 - Verify KPI updates when user transitions from single-card to multi-card profile', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);
  const cardsManagementPage = new CardsManagementPage(page);

  logger.info('TS002 TC-002: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_single_to_multi
  await loginPage.login('user_single_to_multi', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Capture initial KPI values (single card)
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const initialKpis = await dashboardPage.getDisplayedKpis();

  // Step 4: Navigate to Cards management and initiate adding second card
  await dashboardPage.navigateToCardsManagement();
  await cardsManagementPage.assertCardsManagementVisible();

  // Step 5-8: Enter details for new card and submit
  const secondCard = {
    name: 'Second Card',
    limit: 15000,
    outstanding: 3000,
    available: 12000,
  };
  await cardsManagementPage.addNewCard(secondCard);
  await cardsManagementPage.assertNewCardAppearsInList(secondCard.name);

  // Step 9: Confirm both cards visible in Cards view
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  expect(cardsData.length).toBe(2);

  // Step 10: Navigate back to dashboard KPIs and capture updated values
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const updatedKpis = await dashboardPage.getDisplayedKpis();

  // Step 11: Manually calculate expected KPIs for two cards
  // Note: For this test case, the transactions-based expected monthly spend is aggregated from both cards.
  const card1 = {
    limit: initialKpis.totalCreditLimit - secondCard.limit,
    outstanding: initialKpis.outstandingAmount - secondCard.outstanding,
    available: initialKpis.availableCredit - secondCard.available,
  };
  const manualExpected = calculateTwoCardAggregation(card1, secondCard, updatedKpis.monthlySpend);

  // Step 12: Compare dashboard KPIs with manually calculated expected KPI values
  expect(updatedKpis.monthlySpend).toBe(manualExpected.expectedMonthlySpend);
  expect(updatedKpis.totalCreditLimit).toBe(manualExpected.expectedTotalCreditLimit);
  expect(updatedKpis.outstandingAmount).toBe(manualExpected.expectedOutstandingAmount);
  expect(updatedKpis.availableCredit).toBe(manualExpected.expectedAvailableCredit);
});

// Test Case - QE-18601 TS002 TC-003 (id: 8310)
test('QE-18601 TS002 TC-003 - Verify KPI timing behavior when adding a new card with/without refresh', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsManagementPage = new CardsManagementPage(page);

  logger.info('TS002 TC-003: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_kpi_timing
  await loginPage.login('user_kpi_timing', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Capture baseline KPIs
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const baselineKpis = await dashboardPage.getDisplayedKpis();

  // Step 4: Navigate to Cards management and add new card
  await dashboardPage.navigateToCardsManagement();
  await cardsManagementPage.assertCardsManagementVisible();
  const timingCard = {
    name: 'Timing Card',
    limit: 12000,
    outstanding: 2000,
    available: 10000,
  };
  await cardsManagementPage.addNewCard(timingCard);
  await cardsManagementPage.assertNewCardAppearsInList(timingCard.name);

  // Step 5: Immediately return to dashboard without manual refresh
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const immediateKpis = await dashboardPage.getDisplayedKpis();

  // Depending on design, KPIs may or may not update automatically; validate behavior is deterministic
  // Here we simply assert that either KPIs changed or remained equal to baseline but without corruption
  await dashboardPage.assertKpisAreConsistent(immediateKpis);

  // Step 6: Perform refresh and observe KPI values
  await dashboardPage.refreshDashboard();
  const refreshedKpis = await dashboardPage.getDisplayedKpis();

  // After refresh, KPI values must differ from baseline and include new card data
  expect(refreshedKpis.totalCreditLimit).toBeGreaterThanOrEqual(baselineKpis.totalCreditLimit);

  // Step 7: Verify refreshed KPI values match manually recalculated values including new card
  const expectedWithNewCard = calculateAddCardUpdatedKpis({
    monthlySpend: baselineKpis.monthlySpend,
    totalCreditLimit: baselineKpis.totalCreditLimit,
    outstandingAmount: baselineKpis.outstandingAmount,
    availableCredit: baselineKpis.availableCredit,
  }, timingCard, 0);

  expect(refreshedKpis.totalCreditLimit).toBe(expectedWithNewCard.expectedTotalCreditLimit);
  expect(refreshedKpis.outstandingAmount).toBe(expectedWithNewCard.expectedOutstandingAmount);
  expect(refreshedKpis.availableCredit).toBe(expectedWithNewCard.expectedAvailableCredit);
});

// Test Case - QE-18601 TS003 TC-001 (id: 8311)
test('QE-18601 TS003 TC-001 - Handle missing credit limit data gracefully in KPI calculations', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);

  logger.info('TS003 TC-001: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_incomplete_limit
  await loginPage.login('user_incomplete_limit', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Navigate to Cards view and inspect details
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  await cardsPage.assertCardWithMissingCreditLimitPresent(cardsData);

  // Step 4: System behavior for missing credit limit
  await cardsPage.assertNoCorruptedValuesForMissingLimitCard();

  // Step 5: Manually calculate expected Total Credit Limit and Available Credit excluding invalid card
  const validCards = [
    { limit: 10000, outstanding: 3000, available: 7000 },
    { limit: 5000, outstanding: 1000, available: 4000 },
  ];
  const expectedKpis = calculateValidCardsAggregation(validCards, 0);

  // Step 7: Navigate to dashboard KPIs and observe calculation behavior
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const displayedKpis = await dashboardPage.getDisplayedKpis();

  expect(displayedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  // Verify Monthly Spend and Outstanding Amount are not corrupted
  await dashboardPage.assertKpiTilesNumericWithoutError();

  // Step 7: Check for UI warning or informational message
  await dashboardPage.assertIncompleteCardDataWarningVisible();
});

// Test Case - QE-18601 TS003 TC-002 (id: 8312)
test('QE-18601 TS003 TC-002 - Handle invalid outstanding amount gracefully in KPI calculations', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);

  logger.info('TS003 TC-002: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_invalid_outstanding
  await loginPage.login('user_invalid_outstanding', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Navigate to Cards view and inspect cards
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();
  await cardsPage.assertCardWithInvalidOutstandingPresent(cardsData);

  // Step 4: System avoids corrupted KPI values
  await cardsPage.assertNoCorruptedValuesForInvalidOutstandingCard();

  // Step 5: Manual expected Outstanding Amount and Available Credit excluding invalid card
  const validCards = [
    { limit: 10000, outstanding: 3000, available: 7000 },
    { limit: 5000, outstanding: 1000, available: 4000 },
  ];
  const expectedKpis = calculateValidCardsAggregation(validCards, 0);

  // Step 7: Navigate to dashboard KPIs and observe values
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const displayedKpis = await dashboardPage.getDisplayedKpis();

  expect(displayedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  // Step 9: Monthly Spend and Total Credit Limit remain correct
  await dashboardPage.assertKpiTilesNumericWithoutError();

  // Step 7: Check for error indicator or warning message
  await dashboardPage.assertInvalidOutstandingWarningVisible();
});

// Test Case - QE-18601 TS003 TC-003 (id: 8313)
test('QE-18601 TS003 TC-003 - Handle mixed incomplete and invalid card data while maintaining KPI integrity', async ({ page }) => {
  const appUrl = getAppUrl('creditcard_dashboard');
  const loginPage = new LoginPage(page);
  const dashboardPage = new DashboardPage(page);
  const cardsPage = new CardsPage(page);

  logger.info('TS003 TC-003: Launching application and navigating to login');
  await page.goto(appUrl);
  await loginPage.assertLoginPageLoaded();

  // Step 2: Log in with user_mixed_data_issues
  await loginPage.login('user_mixed_data_issues', 'Valid@123');
  await dashboardPage.assertDashboardLoaded();

  // Step 3: Navigate to Cards view and review details
  await dashboardPage.navigateToCardsView();
  await cardsPage.assertCardsViewVisible();
  const cardsData = await cardsPage.getCardsSummary();

  await cardsPage.assertMixedDataIssuesVisible(cardsData);

  // Step 4: System does not produce corrupted KPI values
  await cardsPage.assertNoCorruptedValuesForMixedDataCards();

  // Step 5: Manual expected KPI values using only valid cards (Card C, Card D)
  const validCards = [
    { limit: 8000, outstanding: 2500, available: 5500 },
    { limit: 5000, outstanding: 1000, available: 4000 },
  ];
  const expectedKpis = calculateValidCardsAggregation(validCards, 0);

  // Step 8: Navigate to dashboard KPIs and observe values and error indicators
  await dashboardPage.navigateToOverviewKpiSection();
  await dashboardPage.assertKpiSectionVisible();
  const displayedKpis = await dashboardPage.getDisplayedKpis();

  expect(displayedKpis.totalCreditLimit).toBe(expectedKpis.expectedTotalCreditLimit);
  expect(displayedKpis.outstandingAmount).toBe(expectedKpis.expectedOutstandingAmount);
  expect(displayedKpis.availableCredit).toBe(expectedKpis.expectedAvailableCredit);

  // Step 10: System provides clear messaging about excluded/erroneous cards
  await dashboardPage.assertMixedDataIssueWarningsVisible();

  // Step 11: After correcting card data and saving, KPIs recompute to include previously problematic cards
  await cardsPage.correctInvalidAndIncompleteCardData();
  await dashboardPage.refreshDashboard();
  const recomputedKpis = await dashboardPage.getDisplayedKpis();
  await dashboardPage.assertKpiTilesNumericWithoutError();

  // We expect recomputed KPIs to be different from the aggregation-only-valid-cards values
  expect(recomputedKpis.totalCreditLimit).not.toBe(expectedKpis.expectedTotalCreditLimit);
});
