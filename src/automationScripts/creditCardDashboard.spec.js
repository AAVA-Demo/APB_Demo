const { test, expect } = require('@playwright/test');
const { DashboardPage } = require('./pages/dashboard.page');

test.describe('Credit Card Analysis Dashboard - Monthly Spend Trends', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8314: Verify Monthly Spend Trends displays accurate spending amounts for selected period', async ({ page }) => {
    await dashboardPage.navigateToMonthlySpendTrends();
    await dashboardPage.verifyMonthlySpendTrendsSectionDisplayed();
    await dashboardPage.selectTimePeriod('Last 6 months');
    await dashboardPage.verifyTimePeriodSelected('Last 6 months');
    const expectedSpends = {
      'Jan': '$1200',
      'Feb': '$1500',
      'Mar': '$1300',
      'Apr': '$1800',
      'May': '$1600',
      'Jun': '$1400'
    };
    await dashboardPage.verifyMonthlySpendingAmounts(expectedSpends);
  });

  test('TC-8315: Verify Monthly Spend Trends identifies highest and lowest spending months', async ({ page }) => {
    await dashboardPage.navigateToMonthlySpendTrends();
    await dashboardPage.verifyTrendChartVisible();
    await dashboardPage.selectTimePeriod('Last 12 months');
    await dashboardPage.verifySpendingPatternDisplayed();
    await dashboardPage.verifyHighestSpendingMonth('December', '$2500');
    await dashboardPage.verifyLowestSpendingMonth('February', '$800');
  });

  test('TC-8316: Verify Monthly Spend Trends handles missing month data correctly', async ({ page }) => {
    await dashboardPage.navigateToMonthlySpendTrends();
    await dashboardPage.verifyMonthlySpendTrendsSectionDisplayed();
    await dashboardPage.selectTimePeriod('Jan-Jun 2024');
    const expectedSpends = {
      'Jan': '$1200',
      'Feb': '$1500',
      'Apr': '$1800',
      'May': '$1600',
      'Jun': '$1400'
    };
    await dashboardPage.verifyMonthlySpendingAmounts(expectedSpends);
    await dashboardPage.verifyMissingMonthIndicator('March');
  });
});

test.describe('Credit Card Analysis Dashboard - Card-Wise Spend Analysis', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8317: Verify Card-Wise Spend Analysis displays spending grouped by each card', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSpendAnalysis();
    await dashboardPage.verifyCardWiseSpendAnalysisSectionVisible();
    await dashboardPage.selectTimePeriod('Last 3 months');
    await dashboardPage.verifyAnalysisUpdated();
    const expectedCardSpends = {
      'Card A (****1234)': '$3500',
      'Card B (****5678)': '$2800',
      'Card C (****9012)': '$1900'
    };
    await dashboardPage.verifyCardWiseSpendingAmounts(expectedCardSpends);
  });

  test('TC-8318: Verify Card-Wise Spend Analysis visualization allows comparison across cards', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSpendAnalysis();
    await dashboardPage.verifyVisualizationDisplayed();
    await dashboardPage.selectTimePeriod('Current month');
    await dashboardPage.verifyVisualizationUpdated();
    const expectedCardSpends = {
      'Card A': '$1200',
      'Card B': '$950',
      'Card C': '$1500'
    };
    await dashboardPage.verifyCardSpendingComparison(expectedCardSpends);
    await dashboardPage.verifyAmountsMatchTransactionRecords();
  });

  test('TC-8319: Verify Card-Wise Spend Analysis displays zero spend for cards with no transactions', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSpendAnalysis();
    await dashboardPage.verifyCardWiseSpendAnalysisSectionVisible();
    await dashboardPage.selectTimePeriod('Last month');
    const expectedCardSpends = {
      'Card A': '$1500',
      'Card C': '$2200'
    };
    await dashboardPage.verifyCardWiseSpendingAmounts(expectedCardSpends);
    await dashboardPage.verifyCardZeroSpend('Card B', '$0');
  });
});

test.describe('Credit Card Analysis Dashboard - Category-Wise Spending Analytics', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8320: Verify Category-Wise Spending displays breakdown for all categories', async ({ page }) => {
    await dashboardPage.navigateToCategoryWiseSpending();
    await dashboardPage.verifyCategoryWiseChartVisible();
    await dashboardPage.selectTimePeriod('Last month');
    await dashboardPage.verifyChartUpdated();
    const expectedCategorySpends = {
      'Food & Dining': '$450',
      'Fuel': '$200',
      'Shopping': '$600',
      'Travel': '$300',
      'Entertainment': '$150',
      'Utilities': '$250',
      'Healthcare': '$100',
      'Education': '$50',
      'Miscellaneous': '$100'
    };
    await dashboardPage.verifyCategorySpendingBreakdown(expectedCategorySpends);
  });

  test('TC-8321: Verify Category-Wise Spending calculates correct percentages for each category', async ({ page }) => {
    await dashboardPage.navigateToCategoryWiseSpending();
    await dashboardPage.verifyCategoryAnalyticsSectionDisplayed();
    await dashboardPage.selectTimePeriod('Current month');
    await dashboardPage.verifyDataLoaded();
    const expectedPercentages = {
      'Shopping': '30%',
      'Food & Dining': '22.5%',
      'Fuel': '10%',
      'Travel': '15%',
      'Entertainment': '7.5%',
      'Utilities': '12.5%',
      'Healthcare': '5%',
      'Education': '2.5%',
      'Miscellaneous': '5%'
    };
    await dashboardPage.verifyCategoryPercentages(expectedPercentages);
    await dashboardPage.verifyTotalPercentageEquals100();
  });

  test('TC-8322: Verify Category-Wise Spending displays appropriate message for no transactions', async ({ page }) => {
    await dashboardPage.navigateToCategoryWiseSpending();
    await dashboardPage.verifyCategoryAnalyticsSectionVisible();
    await dashboardPage.selectTimePeriod('Future month');
    await dashboardPage.verifyEmptyChartDisplayed();
    await dashboardPage.verifyNoTransactionsMessage('No transactions found for selected period');
  });
});

test.describe('Credit Card Analysis Dashboard - Interactive Category Spend Charts', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8323: Verify clicking on category displays detailed spend information', async ({ page }) => {
    await dashboardPage.navigateToInteractiveCategoryCharts();
    await dashboardPage.verifyInteractiveChartDisplayed();
    await dashboardPage.clickCategory('Food & Dining');
    await dashboardPage.verifyCategorySelected('Food & Dining');
    const expectedDetails = {
      'Total': '$450',
      'Transactions': '15',
      'Average': '$30'
    };
    await dashboardPage.verifyCategoryDetailedInformation(expectedDetails);
  });

  test('TC-8324: Verify selecting multiple categories displays aggregated results', async ({ page }) => {
    await dashboardPage.navigateToInteractiveCategoryCharts();
    await dashboardPage.verifyInteractiveChartDisplayed();
    const categories = ['Food & Dining', 'Shopping', 'Travel'];
    await dashboardPage.selectMultipleCategories(categories);
    await dashboardPage.verifyMultipleCategoriesSelected(categories);
    const expectedAggregated = {
      'Food & Dining': '$450',
      'Shopping': '$600',
      'Travel': '$300',
      'Total': '$1350'
    };
    await dashboardPage.verifyAggregatedResults(expectedAggregated);
    await dashboardPage.verifyUnselectedCategoriesFilteredOut();
  });

  test('TC-8325: Verify clicking category with no transactions displays empty state message', async ({ page }) => {
    await dashboardPage.navigateToInteractiveCategoryCharts();
    await dashboardPage.verifyInteractiveChartDisplayed();
    await dashboardPage.clickCategory('Education');
    await dashboardPage.verifyCategorySelected('Education');
    await dashboardPage.verifyEmptyStateMessage('No transactions found for Education category');
    await dashboardPage.verifyApplicationStable();
  });
});

test.describe('Credit Card Analysis Dashboard - Category Metadata and Categorization', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8326: Verify transactions are categorized correctly based on metadata', async ({ page }) => {
    const transactions = [
      { merchant: 'Restaurant', metadata: 'food', expectedCategory: 'Food & Dining' },
      { merchant: 'Gas Station', metadata: 'fuel', expectedCategory: 'Fuel' },
      { merchant: 'Amazon', metadata: 'shopping', expectedCategory: 'Shopping' },
      { merchant: 'Hospital', metadata: 'healthcare', expectedCategory: 'Healthcare' }
    ];
    await dashboardPage.importTransactions(transactions);
    await dashboardPage.verifyTransactionsImported();
    await dashboardPage.navigateToCategoryWiseSpending();
    await dashboardPage.verifyCategorySpendingViewDisplayed();
    for (const transaction of transactions) {
      await dashboardPage.verifyTransactionCategorization(transaction.merchant, transaction.expectedCategory);
    }
  });

  test('TC-8327: Verify each transaction has exactly one category assigned', async ({ page }) => {
    await dashboardPage.import20TransactionsAllCategories();
    await dashboardPage.verifyAllTransactionsImported(20);
    await dashboardPage.navigateToTransactionList();
    await dashboardPage.verifyTransactionListDisplayed();
    await dashboardPage.verifyEachTransactionHasSingleCategory(20);
    await dashboardPage.verifyNoUncategorizedTransactions();
  });

  test('TC-8328: Verify transactions with missing metadata are assigned to Miscellaneous', async ({ page }) => {
    const ambiguousTransactions = [
      { merchant: 'Unknown Merchant', metadata: null },
      { merchant: 'Generic Store', metadata: 'ambiguous' }
    ];
    await dashboardPage.importTransactions(ambiguousTransactions);
    await dashboardPage.verifyTransactionsImported();
    await dashboardPage.navigateToCategoryWiseSpending();
    await dashboardPage.verifyCategoryViewDisplayed();
    for (const transaction of ambiguousTransactions) {
      await dashboardPage.verifyTransactionCategorization(transaction.merchant, 'Miscellaneous');
    }
    await dashboardPage.verifyMiscellaneousCategoryIncludesTransactions(ambiguousTransactions);
  });
});

test.describe('Credit Card Analysis Dashboard - Trends With Outstanding Balance', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8329: Verify Trends chart displays spending and outstanding balance for selected month', async ({ page }) => {
    await dashboardPage.navigateToTrendsWithOutstandingBalance();
    await dashboardPage.verifyTrendsChartDisplayed();
    await dashboardPage.selectMonth('March 2024');
    await dashboardPage.verifyMonthSelected('March 2024');
    await dashboardPage.verifyMonthlySpendingDisplayed('March 2024', '$1,500');
    await dashboardPage.verifyOutstandingBalanceDisplayed('March 2024', '$2,300');
    await dashboardPage.verifyBothMetricsDisplayedTogether('$1,500', '$2,300');
  });

  test('TC-8330: Verify Trends chart shows correlation between spending and balance over multiple months', async ({ page }) => {
    await dashboardPage.navigateToTrendsWithOutstandingBalance();
    await dashboardPage.verifyTrendsChartDisplayed();
    await dashboardPage.selectTimePeriod('Jan-Jun 2024');
    await dashboardPage.verifyChartDisplaysAllMonths(6);
    const expectedCorrelation = {
      'Jan': { spend: '$1200', balance: '$1800' },
      'Feb': { spend: '$1500', balance: '$2100' },
      'Mar': { spend: '$1300', balance: '$1900' },
      'Apr': { spend: '$1800', balance: '$2500' },
      'May': { spend: '$1600', balance: '$2200' },
      'Jun': { spend: '$1400', balance: '$2000' }
    };
    await dashboardPage.verifySpendingAndBalanceCorrelation(expectedCorrelation);
    await dashboardPage.verifyVisualCorrelationDisplayed();
  });

  test('TC-8331: Verify Trends chart displays indicator for missing outstanding balance data', async ({ page }) => {
    await dashboardPage.navigateToTrendsWithOutstandingBalance();
    await dashboardPage.verifyTrendsChartDisplayed();
    await dashboardPage.selectMonth('April 2024');
    await dashboardPage.verifySpendingDataDisplayed('April 2024', '$1,800');
    await dashboardPage.verifyMissingBalanceIndicator('April 2024', 'Balance data unavailable');
  });
});

test.describe('Credit Card Analysis Dashboard - Multi-Card Dashboard', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8332: Verify Multi-Card Dashboard displays all user cards', async ({ page }) => {
    await dashboardPage.navigateToMultiCardDashboard();
    await dashboardPage.verifyMultiCardDashboardDisplayed();
    const expectedCards = ['Card A (****1234)', 'Card B (****5678)', 'Card C (****9012)'];
    await dashboardPage.verifyAllCardsDisplayed(expectedCards);
    await dashboardPage.verifyAllCardsAccessible(expectedCards);
  });

  test('TC-8333: Verify Multi-Card Dashboard displays key details for each card', async ({ page }) => {
    await dashboardPage.navigateToMultiCardDashboard();
    await dashboardPage.verifyConsolidatedViewDisplayed();
    const cardADetails = { number: '****1234', limit: '$5,000', balance: '$1,200' };
    await dashboardPage.verifyCardDetails('Card A', cardADetails);
    const cardBDetails = { number: '****5678', limit: '$10,000', balance: '$3,500' };
    await dashboardPage.verifyCardDetails('Card B', cardBDetails);
    const cardCDetails = { number: '****9012', limit: '$7,500', balance: '$2,100' };
    await dashboardPage.verifyCardDetails('Card C', cardCDetails);
  });

  test('TC-8334: Verify Multi-Card Dashboard handles exceeding maximum card limit', async ({ page }) => {
    await dashboardPage.navigateToMultiCardDashboard();
    await dashboardPage.verifyMultiCardDashboardLoads();
    await dashboardPage.verifyPaginationOrErrorForExcessCards();
    const paginationExists = await dashboardPage.checkPaginationExists();
    if (paginationExists) {
      await dashboardPage.verifyFirstPageDisplaysMaxCards(10);
      await dashboardPage.verifyNextButtonAvailable();
    } else {
      await dashboardPage.verifyMaxCardLimitErrorMessage('Maximum card limit exceeded. Please contact support.');
    }
  });
});

test.describe('Credit Card Analysis Dashboard - Card Credit Limit', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8335: Verify credit limit matches master data configuration', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsDisplayed();
    await dashboardPage.selectCard('Card A (****1234)');
    await dashboardPage.verifyCardDetailsShown('Card A');
    await dashboardPage.verifyCreditLimitMatchesMasterData('Card A', '$5,000');
  });

  test('TC-8336: Verify credit limit is displayed as read-only', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsWithCreditLimitDisplayed();
    await dashboardPage.attemptToEditCreditLimit();
    await dashboardPage.verifyCreditLimitNotEditable();
    await dashboardPage.verifyCreditLimitDisplayedAsReadOnly();
  });

  test('TC-8337: Verify system handles missing credit limit data gracefully', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsSectionDisplayed();
    await dashboardPage.selectCard('Card X (****9999)');
    const hasErrorMessage = await dashboardPage.checkForErrorMessage();
    if (hasErrorMessage) {
      await dashboardPage.verifyErrorMessage('Credit limit not available');
    } else {
      await dashboardPage.verifyCreditLimitDefaultValue('$0');
    }
    await dashboardPage.verifyApplicationStable();
  });
});

test.describe('Credit Card Analysis Dashboard - Available Credit Calculation', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8338: Verify available credit calculation is correct', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsDisplayed();
    await dashboardPage.selectCard('Card A');
    await dashboardPage.verifyCardDetailsShow('$5,000', '$1,200');
    await dashboardPage.verifyAvailableCreditCalculation('$3,800');
  });

  test('TC-8339: Verify available credit updates after new transaction', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyInitialAvailableCredit('$3,800');
    await dashboardPage.addNewTransaction('$500');
    await dashboardPage.verifyTransactionAdded();
    await dashboardPage.refreshDashboard();
    await dashboardPage.verifyCardDetailsReloaded();
    await dashboardPage.verifyAvailableCreditUpdated('$3,300');
  });

  test('TC-8340: Verify available credit calculation for over-limit scenario', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsDisplayed();
    await dashboardPage.selectCard('Card B');
    const hasNegativeCredit = await dashboardPage.checkAvailableCreditValue();
    if (hasNegativeCredit === 'negative') {
      await dashboardPage.verifyAvailableCreditCalculation('-$500');
    } else {
      await dashboardPage.verifyAvailableCreditCalculation('$0');
      await dashboardPage.verifyOverLimitIndicator();
    }
    await dashboardPage.verifyWarningMessage('Credit limit exceeded');
  });
});

test.describe('Credit Card Analysis Dashboard - Outstanding Amount', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8341: Verify outstanding amount calculation is correct', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsDisplayed();
    await dashboardPage.selectCard('Card A');
    await dashboardPage.verifyTransactionHistory();
    await dashboardPage.verifyOutstandingAmountCalculation('$1,200');
  });

  test('TC-8342: Verify outstanding amount displays zero for card with no pending balance', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsDisplayed();
    await dashboardPage.selectCard('Card C');
    await dashboardPage.verifyOutstandingAmountZero('$0.00');
    await dashboardPage.verifyNoPendingTransactions();
  });

  test('TC-8343: Verify outstanding amount is displayed as read-only', async ({ page }) => {
    await dashboardPage.navigateToCardDetails();
    await dashboardPage.verifyCardDetailsWithOutstandingAmountDisplayed();
    await dashboardPage.attemptToEditOutstandingAmount();
    await dashboardPage.verifyOutstandingAmountNotEditable();
    await dashboardPage.verifyOutstandingAmountDisplayedAsReadOnly();
  });
});

test.describe('Credit Card Analysis Dashboard - Card-Wise Summary', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8344: Verify Card-Wise Summary displays all three metrics for each card', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSummary();
    await dashboardPage.verifyCardWiseSummarySectionDisplayed();
    const cardAMetrics = { limit: '$5,000', available: '$3,800', outstanding: '$1,200' };
    await dashboardPage.verifyCardSummaryMetrics('Card A (****1234)', cardAMetrics);
    const cardBMetrics = { limit: '$10,000', available: '$6,500', outstanding: '$3,500' };
    await dashboardPage.verifyCardSummaryMetrics('Card B (****5678)', cardBMetrics);
    await dashboardPage.verifyStructuredFormatAndReadability();
  });

  test('TC-8345: Verify Card-Wise Summary updates after transaction', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSummary();
    await dashboardPage.verifyInitialMetrics('Card A', { outstanding: '$1,200', available: '$3,800' });
    await dashboardPage.addNewTransaction('$300');
    await dashboardPage.verifyTransactionAdded();
    await dashboardPage.refreshDashboard();
    await dashboardPage.verifySummarySectionReloaded();
    await dashboardPage.verifyUpdatedMetrics('Card A', { outstanding: '$1,500', available: '$3,500' });
    await dashboardPage.verifyOtherCardsMetricsUnchanged(['Card B', 'Card C']);
  });

  test('TC-8346: Verify Card-Wise Summary displays indicator for incomplete data', async ({ page }) => {
    await dashboardPage.navigateToCardWiseSummary();
    await dashboardPage.verifyCardWiseSummaryDisplayed();
    await dashboardPage.identifyCardWithIncompleteData('Card X (****9999)');
    await dashboardPage.verifyAvailableMetricsDisplayed('Card X', { outstanding: '$500' });
    await dashboardPage.verifyMissingInformationIndicator('Card X', { limit: 'N/A', available: 'N/A' });
  });
});

test.describe('Credit Card Analysis Dashboard - Card Navigation', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8347: Verify switching between cards updates dashboard without page reload', async ({ page }) => {
    const expectedCards = ['Card A (****1234)', 'Card B (****5678)', 'Card C (****9012)'];
    await dashboardPage.verifyCardListDisplayed(expectedCards);
    await dashboardPage.clickCard('Card B (****5678)');
    await dashboardPage.verifyCardSelected('Card B');
    const cardBDetails = { limit: '$10,000', outstanding: '$3,500', available: '$6,500' };
    await dashboardPage.verifyCardDetailsDisplayedWithoutReload(cardBDetails);
    await dashboardPage.verifyNoPageReload();
  });

  test('TC-8348: Verify each card displays correct card-specific information', async ({ page }) => {
    await dashboardPage.selectCard('Card A');
    await dashboardPage.verifyCardDetailsShown({ limit: '$5,000', outstanding: '$1,200' });
    await dashboardPage.selectCard('Card B');
    await dashboardPage.verifyCardDetailsShown({ limit: '$10,000', outstanding: '$3,500' });
    await dashboardPage.selectCard('Card C');
    await dashboardPage.verifyCardDetailsShown({ limit: '$7,500', outstanding: '$2,100' });
    await dashboardPage.verifyEachCardDisplaysUniqueInformation();
  });

  test('TC-8349: Verify system displays loading state when card data is loading', async ({ page }) => {
    await dashboardPage.attemptToSelectCardDuringLoading('Card B');
    await dashboardPage.verifyLoadingStateDisplayed();
    await dashboardPage.waitForDataToLoad();
    const loadingSuccess = await dashboardPage.checkDataLoadedSuccessfully();
    if (loadingSuccess) {
      await dashboardPage.verifyCardDetailsDisplayed();
    } else {
      await dashboardPage.verifyErrorMessage('Unable to load card data. Please try again.');
    }
  });
});

test.describe('Credit Card Analysis Dashboard - Responsive Design', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
  });

  test('TC-8350: Verify dashboard renders correctly on mobile device', async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
    await dashboardPage.verifyContentRendersWithoutLayoutIssues();
    const kpis = {
      'Monthly Spend': '$2,200',
      'Total Credit Limit': '$22,500',
      'Available Credit': '$14,100',
      'Outstanding': '$6,800'
    };
    await dashboardPage.verifyKPIsReadable(kpis);
    await dashboardPage.verifyNoContentOverflow();
  });

  test('TC-8351: Verify layout adapts responsively from desktop to tablet', async ({ page }) => {
    await page.setViewportSize({ width: 1920, height: 1080 });
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
    await dashboardPage.verifyAllDataVisible();
    await page.setViewportSize({ width: 768, height: 1024 });
    await dashboardPage.verifyLayoutAdaptsToTablet();
    await dashboardPage.verifyNoDataLoss();
  });

  test('TC-8352: Verify dashboard works on minimum supported screen width', async ({ page }) => {
    await page.setViewportSize({ width: 320, height: 568 });
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
    await dashboardPage.verifyNoHorizontalScrolling();
    await dashboardPage.verifyVerticalScrollingWorks();
    await dashboardPage.verifyDataIntegrityMaintained();
    await dashboardPage.verifyContentReadableAndUsable();
  });
});

test.describe('Credit Card Analysis Dashboard - Consolidated Multi-Card Overview', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8353: Verify Consolidated Multi-Card Overview shows aggregated metrics', async ({ page }) => {
    await dashboardPage.navigateToConsolidatedOverview();
    await dashboardPage.verifyConsolidatedOverviewDisplayed();
    await dashboardPage.verifyAggregatedMetricsDisplayed();
    const expectedCards = ['Card A (****1234)', 'Card B (****5678)', 'Card C (****9012)'];
    await dashboardPage.verifyAllCardsIncludedInConsolidatedView(expectedCards);
  });

  test('TC-8354: Verify Consolidated Multi-Card Overview calculates totals correctly', async ({ page }) => {
    await dashboardPage.navigateToConsolidatedOverview();
    await dashboardPage.verifyConsolidatedOverviewDisplayed();
    await dashboardPage.verifyTotalCreditLimit('$22,500');
    await dashboardPage.verifyTotalAvailableCredit('$14,100');
    await dashboardPage.verifyTotalOutstandingAmount('$6,800');
  });

  test('TC-8355: Verify Consolidated Multi-Card Overview displays empty state for user with no cards', async ({ page }) => {
    await dashboardPage.navigateToConsolidatedOverview();
    await dashboardPage.verifyConsolidatedOverviewSectionDisplayed();
    await dashboardPage.verifyEmptyStateMessage('No credit cards found. Please add a card to view your dashboard.');
    await dashboardPage.verifyNoMetricsDisplayed();
    await dashboardPage.verifyAddCardOptionAvailable();
  });
});

test.describe('Credit Card Analysis Dashboard - Monthly Spend KPI', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8356: Verify Monthly Spend KPI displays correct calculation', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyMonthlySpendKPIDisplayed();
    await dashboardPage.verifyMonthlySpendCalculation('$2,200');
  });

  test('TC-8357: Verify Monthly Spend KPI displays zero for no transactions', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyMonthlySpendKPIDisplaysZero('$0.00');
    await dashboardPage.verifyNoErrorOrMissingDataIndicator();
  });

  test('TC-8358: Verify Monthly Spend KPI handles incomplete data gracefully', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionDisplayed();
    const hasPartialData = await dashboardPage.checkMonthlySpendKPIResponse();
    if (hasPartialData) {
      await dashboardPage.verifyPartialDataWithWarning();
    } else {
      await dashboardPage.verifyErrorMessage('Unable to calculate monthly spend');
    }
    await dashboardPage.verifyWarningOrErrorMessageDisplayed();
  });
});

test.describe('Credit Card Analysis Dashboard - Total Credit Limit KPI', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8359: Verify Total Credit Limit KPI displays correct calculation for multiple cards', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyTotalCreditLimitKPIDisplayed();
    await dashboardPage.verifyTotalCreditLimitCalculation('$22,500');
  });

  test('TC-8360: Verify Total Credit Limit KPI displays single card limit', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyTotalCreditLimitKPIDisplaysSingleCard('$5,000');
  });

  test('TC-8361: Verify Total Credit Limit KPI handles invalid credit limits', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionDisplayed();
    const hasPartialSum = await dashboardPage.checkTotalCreditLimitKPIResponse();
    if (hasPartialSum) {
      await dashboardPage.verifyPartialSumWithWarning('$12,500');
    } else {
      await dashboardPage.verifyValidationMessage('Credit limit data missing for one or more cards');
    }
  });
});

test.describe('Credit Card Analysis Dashboard - Available Credit KPI', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8362: Verify Available Credit KPI displays correct calculation', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyAvailableCreditKPIDisplayed();
    await dashboardPage.verifyAvailableCreditCalculation('$14,100');
  });

  test('TC-8363: Verify Available Credit KPI updates after new transaction', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyInitialAvailableCreditKPI('$14,100');
    await dashboardPage.addNewTransaction('$500');
    await dashboardPage.verifyTransactionAdded();
    await dashboardPage.refreshDashboard();
    await dashboardPage.verifyAvailableCreditKPIUpdated('$13,600');
  });

  test('TC-8364: Verify Available Credit KPI handles missing credit limit data', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionDisplayed();
    const hasPartialValue = await dashboardPage.checkAvailableCreditKPIResponse();
    if (hasPartialValue === 'partial') {
      await dashboardPage.verifyPartialCalculation();
    } else if (hasPartialValue === 'zero') {
      await dashboardPage.verifyAvailableCreditKPIDisplaysZero();
    } else {
      await dashboardPage.verifyErrorMessage('Unable to calculate available credit due to missing data');
    }
  });
});

test.describe('Credit Card Analysis Dashboard - Outstanding Amount KPI', () => {
  let dashboardPage;

  test.beforeEach(async ({ page }) => {
    dashboardPage = new DashboardPage(page);
    await dashboardPage.navigate();
    await dashboardPage.verifyDashboardLoaded();
  });

  test('TC-8365: Verify Outstanding Amount KPI displays correct calculation', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyOutstandingAmountKPIDisplayed();
    await dashboardPage.verifyOutstandingAmountCalculation('$6,800');
  });

  test('TC-8366: Verify Outstanding Amount KPI displays zero for no pending balances', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionVisible();
    await dashboardPage.verifyOutstandingAmountKPIDisplaysZero('$0.00');
    await dashboardPage.verifyAllCardsShowZeroBalance();
  });

  test('TC-8367: Verify Outstanding Amount KPI handles corrupted transaction data', async ({ page }) => {
    await dashboardPage.navigateToDashboardKPIs();
    await dashboardPage.verifyKPIsSectionDisplayed();
    const hasPartialValue = await dashboardPage.checkOutstandingAmountKPIResponse();
    if (hasPartialValue) {
      await dashboardPage.verifyPartialCalculationForValidCards();
    } else {
      await dashboardPage.verifyErrorMessage('Unable to calculate outstanding amount. Transaction data unavailable.');
    }
    await dashboardPage.verifyApplicationStable();
  });
});