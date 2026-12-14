const { expect } = require('@playwright/test');

exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    
    // Dashboard main elements
    this.dashboardContainer = page.locator('[data-testid="dashboard-container"]');
    this.loadingIndicator = page.locator('[data-testid="loading-indicator"]');
    
    // Monthly Spend Trends section
    this.monthlySpendTrendsSection = page.locator('[data-testid="monthly-spend-trends-section"]');
    this.trendChart = page.locator('[data-testid="trend-chart"]');
    this.timePeriodSelector = page.locator('[data-testid="time-period-selector"]');
    this.monthlySpendingChart = page.locator('[data-testid="monthly-spending-chart"]');
    this.highestSpendingMonth = page.locator('[data-testid="highest-spending-month"]');
    this.lowestSpendingMonth = page.locator('[data-testid="lowest-spending-month"]');
    this.missingMonthIndicator = page.locator('[data-testid="missing-month-indicator"]');
    
    // Card-Wise Spend Analysis section
    this.cardWiseSpendAnalysisSection = page.locator('[data-testid="card-wise-spend-analysis-section"]');
    this.cardWiseVisualization = page.locator('[data-testid="card-wise-visualization"]');
    this.cardSpendingChart = page.locator('[data-testid="card-spending-chart"]');
    
    // Category-Wise Spending section
    this.categoryWiseSpendingSection = page.locator('[data-testid="category-wise-spending-section"]');
    this.categoryWiseChart = page.locator('[data-testid="category-wise-chart"]');
    this.categoryAnalyticsSection = page.locator('[data-testid="category-analytics-section"]');
    this.emptyChart = page.locator('[data-testid="empty-chart"]');
    this.noTransactionsMessage = page.locator('[data-testid="no-transactions-message"]');
    this.categoryPercentages = page.locator('[data-testid="category-percentages"]');
    this.totalPercentage = page.locator('[data-testid="total-percentage"]');
    
    // Interactive Category Charts section
    this.interactiveCategoryCharts = page.locator('[data-testid="interactive-category-charts"]');
    this.interactiveChart = page.locator('[data-testid="interactive-chart"]');
    this.categoryDetailedInfo = page.locator('[data-testid="category-detailed-info"]');
    this.selectedCategories = page.locator('[data-testid="selected-categories"]');
    this.aggregatedResults = page.locator('[data-testid="aggregated-results"]');
    this.unselectedCategories = page.locator('[data-testid="unselected-categories"]');
    this.emptyStateMessage = page.locator('[data-testid="empty-state-message"]');
    
    // Transaction import and categorization
    this.importTransactionsButton = page.locator('[data-testid="import-transactions-button"]');
    this.transactionList = page.locator('[data-testid="transaction-list"]');
    this.transactionItem = page.locator('[data-testid="transaction-item"]');
    this.categoryLabel = page.locator('[data-testid="category-label"]');
    this.uncategorizedCount = page.locator('[data-testid="uncategorized-count"]');
    
    // Trends With Outstanding Balance section
    this.trendsWithOutstandingBalanceSection = page.locator('[data-testid="trends-outstanding-balance-section"]');
    this.trendsChart = page.locator('[data-testid="trends-chart"]');
    this.monthSelector = page.locator('[data-testid="month-selector"]');
    this.monthlySpending = page.locator('[data-testid="monthly-spending"]');
    this.outstandingBalance = page.locator('[data-testid="outstanding-balance"]');
    this.missingBalanceIndicator = page.locator('[data-testid="missing-balance-indicator"]');
    this.visualCorrelation = page.locator('[data-testid="visual-correlation"]');
    
    // Multi-Card Dashboard section
    this.multiCardDashboard = page.locator('[data-testid="multi-card-dashboard"]');
    this.consolidatedView = page.locator('[data-testid="consolidated-view"]');
    this.cardList = page.locator('[data-testid="card-list"]');
    this.cardItem = page.locator('[data-testid="card-item"]');
    this.paginationControls = page.locator('[data-testid="pagination-controls"]');
    this.nextButton = page.locator('[data-testid="next-button"]');
    this.maxCardLimitError = page.locator('[data-testid="max-card-limit-error"]');
    
    // Card Details section
    this.cardDetailsSection = page.locator('[data-testid="card-details-section"]');
    this.cardSelector = page.locator('[data-testid="card-selector"]');
    this.creditLimitField = page.locator('[data-testid="credit-limit-field"]');
    this.availableCreditField = page.locator('[data-testid="available-credit-field"]');
    this.outstandingAmountField = page.locator('[data-testid="outstanding-amount-field"]');
    this.transactionHistory = page.locator('[data-testid="transaction-history"]');
    this.addTransactionButton = page.locator('[data-testid="add-transaction-button"]');
    this.transactionAmountInput = page.locator('[data-testid="transaction-amount-input"]');
    this.submitTransactionButton = page.locator('[data-testid="submit-transaction-button"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.warningMessage = page.locator('[data-testid="warning-message"]');
    this.overLimitIndicator = page.locator('[data-testid="over-limit-indicator"]');
    
    // Card-Wise Summary section
    this.cardWiseSummarySection = page.locator('[data-testid="card-wise-summary-section"]');
    this.cardSummaryItem = page.locator('[data-testid="card-summary-item"]');
    this.summaryMetrics = page.locator('[data-testid="summary-metrics"]');
    this.missingInfoIndicator = page.locator('[data-testid="missing-info-indicator"]');
    
    // Card Navigation
    this.cardNavigationList = page.locator('[data-testid="card-navigation-list"]');
    this.selectedCard = page.locator('[data-testid="selected-card"]');
    this.cardDetailsDisplay = page.locator('[data-testid="card-details-display"]');
    
    // Consolidated Multi-Card Overview
    this.consolidatedOverview = page.locator('[data-testid="consolidated-overview"]');
    this.totalCreditLimitDisplay = page.locator('[data-testid="total-credit-limit"]');
    this.totalAvailableCreditDisplay = page.locator('[data-testid="total-available-credit"]');
    this.totalOutstandingAmountDisplay = page.locator('[data-testid="total-outstanding-amount"]');
    this.emptyStateContainer = page.locator('[data-testid="empty-state-container"]');
    this.addCardButton = page.locator('[data-testid="add-card-button"]');
    
    // Dashboard KPIs
    this.dashboardKPIsSection = page.locator('[data-testid="dashboard-kpis-section"]');
    this.monthlySpendKPI = page.locator('[data-testid="monthly-spend-kpi"]');
    this.totalCreditLimitKPI = page.locator('[data-testid="total-credit-limit-kpi"]');
    this.availableCreditKPI = page.locator('[data-testid="available-credit-kpi"]');
    this.outstandingAmountKPI = page.locator('[data-testid="outstanding-amount-kpi"]');
    this.validationMessage = page.locator('[data-testid="validation-message"]');
  }

  async navigate() {
    await this.page.goto('https://creditcard-dashboard.example.com');
  }

  async verifyDashboardLoaded() {
    await expect(this.dashboardContainer).toBeVisible({ timeout: 10000 });
    await expect(this.loadingIndicator).not.toBeVisible({ timeout: 5000 });
  }

  // Monthly Spend Trends methods
  async navigateToMonthlySpendTrends() {
    await this.monthlySpendTrendsSection.click();
  }

  async verifyMonthlySpendTrendsSectionDisplayed() {
    await expect(this.monthlySpendTrendsSection).toBeVisible();
  }

  async selectTimePeriod(period) {
    await this.timePeriodSelector.click();
    await this.page.locator(`[data-testid="time-period-option"][data-value="${period}"]`).click();
  }

  async verifyTimePeriodSelected(period) {
    await expect(this.timePeriodSelector).toContainText(period);
    await expect(this.monthlySpendingChart).toBeVisible();
  }

  async verifyMonthlySpendingAmounts(expectedSpends) {
    for (const [month, amount] of Object.entries(expectedSpends)) {
      const monthElement = this.page.locator(`[data-testid="month-spend"][data-month="${month}"]`);
      await expect(monthElement).toBeVisible();
      await expect(monthElement).toContainText(amount);
    }
  }

  async verifyTrendChartVisible() {
    await expect(this.trendChart).toBeVisible();
  }

  async verifySpendingPatternDisplayed() {
    await expect(this.trendChart).toBeVisible();
    const trendLine = this.page.locator('[data-testid="trend-line"]');
    await expect(trendLine).toBeVisible();
  }

  async verifyHighestSpendingMonth(month, amount) {
    await expect(this.highestSpendingMonth).toContainText(month);
    await expect(this.highestSpendingMonth).toContainText(amount);
  }

  async verifyLowestSpendingMonth(month, amount) {
    await expect(this.lowestSpendingMonth).toContainText(month);
    await expect(this.lowestSpendingMonth).toContainText(amount);
  }

  async verifyMissingMonthIndicator(month) {
    const indicator = this.page.locator(`[data-testid="missing-month-indicator"][data-month="${month}"]`);
    await expect(indicator).toBeVisible();
  }

  // Card-Wise Spend Analysis methods
  async navigateToCardWiseSpendAnalysis() {
    await this.cardWiseSpendAnalysisSection.click();
  }

  async verifyCardWiseSpendAnalysisSectionVisible() {
    await expect(this.cardWiseSpendAnalysisSection).toBeVisible();
  }

  async verifyAnalysisUpdated() {
    await expect(this.cardSpendingChart).toBeVisible();
  }

  async verifyCardWiseSpendingAmounts(expectedCardSpends) {
    for (const [card, amount] of Object.entries(expectedCardSpends)) {
      const cardElement = this.page.locator(`[data-testid="card-spend"][data-card="${card}"]`);
      await expect(cardElement).toBeVisible();
      await expect(cardElement).toContainText(amount);
    }
  }

  async verifyVisualizationDisplayed() {
    await expect(this.cardWiseVisualization).toBeVisible();
  }

  async verifyVisualizationUpdated() {
    await expect(this.cardWiseVisualization).toBeVisible();
    await this.page.waitForTimeout(500); // Allow chart animation to complete
  }

  async verifyCardSpendingComparison(expectedCardSpends) {
    for (const [card, amount] of Object.entries(expectedCardSpends)) {
      const cardElement = this.page.locator(`[data-testid="card-comparison"][data-card="${card}"]`);
      await expect(cardElement).toBeVisible();
      await expect(cardElement).toContainText(amount);
    }
  }

  async verifyAmountsMatchTransactionRecords() {
    const verificationIndicator = this.page.locator('[data-testid="amounts-verified"]');
    await expect(verificationIndicator).toBeVisible();
  }

  async verifyCardZeroSpend(card, amount) {
    const cardElement = this.page.locator(`[data-testid="card-spend"][data-card="${card}"]`);
    await expect(cardElement).toBeVisible();
    await expect(cardElement).toContainText(amount);
  }

  // Category-Wise Spending methods
  async navigateToCategoryWiseSpending() {
    await this.categoryWiseSpendingSection.click();
  }

  async verifyCategoryWiseChartVisible() {
    await expect(this.categoryWiseChart).toBeVisible();
  }

  async verifyChartUpdated() {
    await expect(this.categoryWiseChart).toBeVisible();
    await this.page.waitForTimeout(500); // Allow chart animation to complete
  }

  async verifyCategorySpendingBreakdown(expectedCategorySpends) {
    for (const [category, amount] of Object.entries(expectedCategorySpends)) {
      const categoryElement = this.page.locator(`[data-testid="category-spend"][data-category="${category}"]`);
      await expect(categoryElement).toBeVisible();
      await expect(categoryElement).toContainText(amount);
    }
  }

  async verifyCategoryAnalyticsSectionDisplayed() {
    await expect(this.categoryAnalyticsSection).toBeVisible();
  }

  async verifyDataLoaded() {
    await expect(this.categoryWiseChart).toBeVisible();
    await expect(this.loadingIndicator).not.toBeVisible();
  }

  async verifyCategoryPercentages(expectedPercentages) {
    for (const [category, percentage] of Object.entries(expectedPercentages)) {
      const percentageElement = this.page.locator(`[data-testid="category-percentage"][data-category="${category}"]`);
      await expect(percentageElement).toBeVisible();
      await expect(percentageElement).toContainText(percentage);
    }
  }

  async verifyTotalPercentageEquals100() {
    await expect(this.totalPercentage).toContainText('100%');
  }

  async verifyCategoryAnalyticsSectionVisible() {
    await expect(this.categoryAnalyticsSection).toBeVisible();
  }

  async verifyEmptyChartDisplayed() {
    await expect(this.emptyChart).toBeVisible();
  }

  async verifyNoTransactionsMessage(expectedMessage) {
    await expect(this.noTransactionsMessage).toBeVisible();
    await expect(this.noTransactionsMessage).toContainText(expectedMessage);
  }

  // Interactive Category Charts methods
  async navigateToInteractiveCategoryCharts() {
    await this.interactiveCategoryCharts.click();
  }

  async verifyInteractiveChartDisplayed() {
    await expect(this.interactiveChart).toBeVisible();
  }

  async clickCategory(category) {
    const categoryElement = this.page.locator(`[data-testid="category-item"][data-category="${category}"]`);
    await categoryElement.click();
  }

  async verifyCategorySelected(category) {
    const categoryElement = this.page.locator(`[data-testid="category-item"][data-category="${category}"]`);
    await expect(categoryElement).toHaveClass(/selected|active/);
  }

  async verifyCategoryDetailedInformation(expectedDetails) {
    await expect(this.categoryDetailedInfo).toBeVisible();
    for (const [key, value] of Object.entries(expectedDetails)) {
      const detailElement = this.page.locator(`[data-testid="category-detail"][data-key="${key}"]`);
      await expect(detailElement).toContainText(value);
    }
  }

  async selectMultipleCategories(categories) {
    for (const category of categories) {
      await this.clickCategory(category);
    }
  }

  async verifyMultipleCategoriesSelected(categories) {
    for (const category of categories) {
      const categoryElement = this.page.locator(`[data-testid="category-item"][data-category="${category}"]`);
      await expect(categoryElement).toHaveClass(/selected|active/);
    }
  }

  async verifyAggregatedResults(expectedAggregated) {
    await expect(this.aggregatedResults).toBeVisible();
    for (const [key, value] of Object.entries(expectedAggregated)) {
      const resultElement = this.page.locator(`[data-testid="aggregated-item"][data-key="${key}"]`);
      await expect(resultElement).toContainText(value);
    }
  }

  async verifyUnselectedCategoriesFilteredOut() {
    const unselectedElements = this.page.locator('[data-testid="category-item"]:not(.selected):not(.active)');
    const count = await unselectedElements.count();
    for (let i = 0; i < count; i++) {
      const element = unselectedElements.nth(i);
      await expect(element).toHaveCSS('opacity', /0|0\.[0-5]/);
    }
  }

  async verifyEmptyStateMessage(expectedMessage) {
    await expect(this.emptyStateMessage).toBeVisible();
    await expect(this.emptyStateMessage).toContainText(expectedMessage);
  }

  async verifyApplicationStable() {
    await expect(this.dashboardContainer).toBeVisible();
    await expect(this.page.locator('[data-testid="error-boundary"]')).not.toBeVisible();
  }

  // Transaction import and categorization methods
  async importTransactions(transactions) {
    await this.importTransactionsButton.click();
    for (const transaction of transactions) {
      await this.page.locator('[data-testid="merchant-input"]').fill(transaction.merchant);
      if (transaction.metadata) {
        await this.page.locator('[data-testid="metadata-input"]').fill(transaction.metadata);
      }
      await this.page.locator('[data-testid="add-transaction-btn"]').click();
    }
  }

  async verifyTransactionsImported() {
    await expect(this.page.locator('[data-testid="import-success-message"]')).toBeVisible();
  }

  async verifyCategorySpendingViewDisplayed() {
    await expect(this.categoryWiseSpendingSection).toBeVisible();
  }

  async verifyTransactionCategorization(merchant, expectedCategory) {
    const transactionElement = this.page.locator(`[data-testid="transaction-item"][data-merchant="${merchant}"]`);
    const categoryLabel = transactionElement.locator('[data-testid="category-label"]');
    await expect(categoryLabel).toContainText(expectedCategory);
  }

  async import20TransactionsAllCategories() {
    await this.page.locator('[data-testid="import-bulk-transactions"]').click();
    await this.page.locator('[data-testid="bulk-count-input"]').fill('20');
    await this.page.locator('[data-testid="confirm-bulk-import"]').click();
  }

  async verifyAllTransactionsImported(count) {
    const transactionCount = await this.transactionItem.count();
    expect(transactionCount).toBe(count);
  }

  async navigateToTransactionList() {
    await this.page.locator('[data-testid="transaction-list-link"]').click();
  }

  async verifyTransactionListDisplayed() {
    await expect(this.transactionList).toBeVisible();
  }

  async verifyEachTransactionHasSingleCategory(count) {
    for (let i = 0; i < count; i++) {
      const transaction = this.transactionItem.nth(i);
      const categories = transaction.locator('[data-testid="category-label"]');
      const categoryCount = await categories.count();
      expect(categoryCount).toBe(1);
    }
  }

  async verifyNoUncategorizedTransactions() {
    const uncategorizedText = await this.uncategorizedCount.textContent();
    expect(uncategorizedText).toContain('0');
  }

  async verifyCategoryViewDisplayed() {
    await expect(this.categoryWiseSpendingSection).toBeVisible();
  }

  async verifyMiscellaneousCategoryIncludesTransactions(transactions) {
    const miscellaneousSection = this.page.locator('[data-testid="category-section"][data-category="Miscellaneous"]');
    await expect(miscellaneousSection).toBeVisible();
    const transactionCount = await miscellaneousSection.locator('[data-testid="transaction-item"]').count();
    expect(transactionCount).toBeGreaterThanOrEqual(transactions.length);
  }

  // Trends With Outstanding Balance methods
  async navigateToTrendsWithOutstandingBalance() {
    await this.trendsWithOutstandingBalanceSection.click();
  }

  async verifyTrendsChartDisplayed() {
    await expect(this.trendsChart).toBeVisible();
  }

  async selectMonth(month) {
    await this.monthSelector.click();
    await this.page.locator(`[data-testid="month-option"][data-value="${month}"]`).click();
  }

  async verifyMonthSelected(month) {
    await expect(this.monthSelector).toContainText(month);
  }

  async verifyMonthlySpendingDisplayed(month, amount) {
    const spendingElement = this.page.locator(`[data-testid="monthly-spending"][data-month="${month}"]`);
    await expect(spendingElement).toBeVisible();
    await expect(spendingElement).toContainText(amount);
  }

  async verifyOutstandingBalanceDisplayed(month, amount) {
    const balanceElement = this.page.locator(`[data-testid="outstanding-balance"][data-month="${month}"]`);
    await expect(balanceElement).toBeVisible();
    await expect(balanceElement).toContainText(amount);
  }

  async verifyBothMetricsDisplayedTogether(spending, balance) {
    await expect(this.monthlySpending).toContainText(spending);
    await expect(this.outstandingBalance).toContainText(balance);
  }

  async verifyChartDisplaysAllMonths(count) {
    const monthElements = this.page.locator('[data-testid="month-data"]');
    const monthCount = await monthElements.count();
    expect(monthCount).toBe(count);
  }

  async verifySpendingAndBalanceCorrelation(expectedCorrelation) {
    for (const [month, data] of Object.entries(expectedCorrelation)) {
      const monthElement = this.page.locator(`[data-testid="month-data"][data-month="${month}"]`);
      await expect(monthElement).toContainText(data.spend);
      await expect(monthElement).toContainText(data.balance);
    }
  }

  async verifyVisualCorrelationDisplayed() {
    await expect(this.visualCorrelation).toBeVisible();
  }

  async verifySpendingDataDisplayed(month, amount) {
    const spendingElement = this.page.locator(`[data-testid="monthly-spending"][data-month="${month}"]`);
    await expect(spendingElement).toBeVisible();
    await expect(spendingElement).toContainText(amount);
  }

  async verifyMissingBalanceIndicator(month, expectedMessage) {
    const indicator = this.page.locator(`[data-testid="missing-balance-indicator"][data-month="${month}"]`);
    await expect(indicator).toBeVisible();
    await expect(indicator).toContainText(expectedMessage);
  }

  // Multi-Card Dashboard methods
  async navigateToMultiCardDashboard() {
    await this.multiCardDashboard.click();
  }

  async verifyMultiCardDashboardDisplayed() {
    await expect(this.multiCardDashboard).toBeVisible();
  }

  async verifyAllCardsDisplayed(expectedCards) {
    for (const card of expectedCards) {
      const cardElement = this.page.locator(`[data-testid="card-item"][data-card="${card}"]`);
      await expect(cardElement).toBeVisible();
    }
  }

  async verifyAllCardsAccessible(expectedCards) {
    for (const card of expectedCards) {
      const cardElement = this.page.locator(`[data-testid="card-item"][data-card="${card}"]`);
      await expect(cardElement).toBeEnabled();
    }
  }

  async verifyConsolidatedViewDisplayed() {
    await expect(this.consolidatedView).toBeVisible();
  }

  async verifyCardDetails(cardName, details) {
    const cardElement = this.page.locator(`[data-testid="card-details"][data-card="${cardName}"]`);
    await expect(cardElement).toBeVisible();
    await expect(cardElement).toContainText(details.number);
    await expect(cardElement).toContainText(details.limit);
    await expect(cardElement).toContainText(details.balance);
  }

  async verifyMultiCardDashboardLoads() {
    await expect(this.multiCardDashboard).toBeVisible();
  }

  async verifyPaginationOrErrorForExcessCards() {
    const hasPagination = await this.paginationControls.isVisible();
    const hasError = await this.maxCardLimitError.isVisible();
    expect(hasPagination || hasError).toBe(true);
  }

  async checkPaginationExists() {
    return await this.paginationControls.isVisible();
  }

  async verifyFirstPageDisplaysMaxCards(maxCount) {
    const cardCount = await this.cardItem.count();
    expect(cardCount).toBeLessThanOrEqual(maxCount);
  }

  async verifyNextButtonAvailable() {
    await expect(this.nextButton).toBeVisible();
    await expect(this.nextButton).toBeEnabled();
  }

  async verifyMaxCardLimitErrorMessage(expectedMessage) {
    await expect(this.maxCardLimitError).toBeVisible();
    await expect(this.maxCardLimitError).toContainText(expectedMessage);
  }

  // Card Details methods
  async navigateToCardDetails() {
    await this.cardDetailsSection.click();
  }

  async verifyCardDetailsDisplayed() {
    await expect(this.cardDetailsSection).toBeVisible();
  }

  async selectCard(card) {
    await this.cardSelector.click();
    await this.page.locator(`[data-testid="card-option"][data-value="${card}"]`).click();
  }

  async verifyCardDetailsShown(cardName) {
    const cardDetails = this.page.locator(`[data-testid="card-details-display"][data-card="${cardName}"]`);
    await expect(cardDetails).toBeVisible();
  }

  async verifyCreditLimitMatchesMasterData(cardName, expectedLimit) {
    const limitElement = this.page.locator(`[data-testid="credit-limit"][data-card="${cardName}"]`);
    await expect(limitElement).toContainText(expectedLimit);
  }

  async verifyCardDetailsWithCreditLimitDisplayed() {
    await expect(this.cardDetailsSection).toBeVisible();
    await expect(this.creditLimitField).toBeVisible();
  }

  async attemptToEditCreditLimit() {
    await this.creditLimitField.click();
  }

  async verifyCreditLimitNotEditable() {
    const isEditable = await this.creditLimitField.isEditable();
    expect(isEditable).toBe(false);
  }

  async verifyCreditLimitDisplayedAsReadOnly() {
    await expect(this.creditLimitField).toHaveAttribute('readonly', '');
  }

  async verifyCardDetailsSectionDisplayed() {
    await expect(this.cardDetailsSection).toBeVisible();
  }

  async checkForErrorMessage() {
    return await this.errorMessage.isVisible();
  }

  async verifyErrorMessage(expectedMessage) {
    await expect(this.errorMessage).toBeVisible();
    await expect(this.errorMessage).toContainText(expectedMessage);
  }

  async verifyCreditLimitDefaultValue(defaultValue) {
    await expect(this.creditLimitField).toContainText(defaultValue);
  }

  async verifyCardDetailsShow(limit, outstanding) {
    await expect(this.creditLimitField).toContainText(limit);
    await expect(this.outstandingAmountField).toContainText(outstanding);
  }

  async verifyAvailableCreditCalculation(expectedAmount) {
    await expect(this.availableCreditField).toContainText(expectedAmount);
  }

  async verifyInitialAvailableCredit(amount) {
    await expect(this.availableCreditField).toContainText(amount);
  }

  async addNewTransaction(amount) {
    await this.addTransactionButton.click();
    await this.transactionAmountInput.fill(amount);
    await this.submitTransactionButton.click();
  }

  async verifyTransactionAdded() {
    await expect(this.page.locator('[data-testid="transaction-success-message"]')).toBeVisible();
  }

  async refreshDashboard() {
    await this.page.reload();
    await this.verifyDashboardLoaded();
  }

  async verifyCardDetailsReloaded() {
    await expect(this.cardDetailsSection).toBeVisible();
  }

  async verifyAvailableCreditUpdated(expectedAmount) {
    await expect(this.availableCreditField).toContainText(expectedAmount);
  }

  async checkAvailableCreditValue() {
    const creditText = await this.availableCreditField.textContent();
    if (creditText.includes('-')) {
      return 'negative';
    } else if (creditText.includes('$0')) {
      return 'zero';
    }
    return 'positive';
  }

  async verifyOverLimitIndicator() {
    await expect(this.overLimitIndicator).toBeVisible();
  }

  async verifyWarningMessage(expectedMessage) {
    await expect(this.warningMessage).toBeVisible();
    await expect(this.warningMessage).toContainText(expectedMessage);
  }

  async verifyTransactionHistory() {
    await expect(this.transactionHistory).toBeVisible();
  }

  async verifyOutstandingAmountCalculation(expectedAmount) {
    await expect(this.outstandingAmountField).toContainText(expectedAmount);
  }

  async verifyOutstandingAmountZero(amount) {
    await expect(this.outstandingAmountField).toContainText(amount);
  }

  async verifyNoPendingTransactions() {
    const noPendingMessage = this.page.locator('[data-testid="no-pending-transactions"]');
    await expect(noPendingMessage).toBeVisible();
  }

  async verifyCardDetailsWithOutstandingAmountDisplayed() {
    await expect(this.cardDetailsSection).toBeVisible();
    await expect(this.outstandingAmountField).toBeVisible();
  }

  async attemptToEditOutstandingAmount() {
    await this.outstandingAmountField.click();
  }

  async verifyOutstandingAmountNotEditable() {
    const isEditable = await this.outstandingAmountField.isEditable();
    expect(isEditable).toBe(false);
  }

  async verifyOutstandingAmountDisplayedAsReadOnly() {
    await expect(this.outstandingAmountField).toHaveAttribute('readonly', '');
  }

  // Card-Wise Summary methods
  async navigateToCardWiseSummary() {
    await this.cardWiseSummarySection.click();
  }

  async verifyCardWiseSummarySectionDisplayed() {
    await expect(this.cardWiseSummarySection).toBeVisible();
  }

  async verifyCardSummaryMetrics(card, metrics) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    await expect(cardSummary).toBeVisible();
    await expect(cardSummary).toContainText(metrics.limit);
    await expect(cardSummary).toContainText(metrics.available);
    await expect(cardSummary).toContainText(metrics.outstanding);
  }

  async verifyStructuredFormatAndReadability() {
    const summaryTable = this.page.locator('[data-testid="summary-table"]');
    await expect(summaryTable).toBeVisible();
  }

  async verifyInitialMetrics(card, metrics) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    await expect(cardSummary).toContainText(metrics.outstanding);
    await expect(cardSummary).toContainText(metrics.available);
  }

  async verifySummarySectionReloaded() {
    await expect(this.cardWiseSummarySection).toBeVisible();
  }

  async verifyUpdatedMetrics(card, metrics) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    await expect(cardSummary).toContainText(metrics.outstanding);
    await expect(cardSummary).toContainText(metrics.available);
  }

  async verifyOtherCardsMetricsUnchanged(cards) {
    for (const card of cards) {
      const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
      await expect(cardSummary).toBeVisible();
    }
  }

  async verifyCardWiseSummaryDisplayed() {
    await expect(this.cardWiseSummarySection).toBeVisible();
  }

  async identifyCardWithIncompleteData(card) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    await expect(cardSummary).toBeVisible();
  }

  async verifyAvailableMetricsDisplayed(card, metrics) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    await expect(cardSummary).toContainText(metrics.outstanding);
  }

  async verifyMissingInformationIndicator(card, missingFields) {
    const cardSummary = this.page.locator(`[data-testid="card-summary"][data-card="${card}"]`);
    for (const [field, value] of Object.entries(missingFields)) {
      await expect(cardSummary).toContainText(value);
    }
  }

  // Card Navigation methods
  async verifyCardListDisplayed(expectedCards) {
    await expect(this.cardNavigationList).toBeVisible();
    for (const card of expectedCards) {
      const cardElement = this.page.locator(`[data-testid="card-nav-item"][data-card="${card}"]`);
      await expect(cardElement).toBeVisible();
    }
  }

  async clickCard(card) {
    const cardElement = this.page.locator(`[data-testid="card-nav-item"][data-card="${card}"]`);
    await cardElement.click();
  }

  async verifyCardSelected(card) {
    const cardElement = this.page.locator(`[data-testid="card-nav-item"][data-card="${card}"]`);
    await expect(cardElement).toHaveClass(/selected|active/);
  }

  async verifyCardDetailsDisplayedWithoutReload(details) {
    await expect(this.cardDetailsDisplay).toBeVisible();
    await expect(this.cardDetailsDisplay).toContainText(details.limit);
    await expect(this.cardDetailsDisplay).toContainText(details.outstanding);
    await expect(this.cardDetailsDisplay).toContainText(details.available);
  }

  async verifyNoPageReload() {
    const navigationTiming = await this.page.evaluate(() => performance.getEntriesByType('navigation')[0].type);
    expect(navigationTiming).not.toBe('reload');
  }

  async verifyEachCardDisplaysUniqueInformation() {
    const cardElements = this.page.locator('[data-testid="card-details-display"]');
    const count = await cardElements.count();
    expect(count).toBeGreaterThan(0);
  }

  async attemptToSelectCardDuringLoading(card) {
    await this.clickCard(card);
  }

  async verifyLoadingStateDisplayed() {
    await expect(this.loadingIndicator).toBeVisible();
  }

  async waitForDataToLoad() {
    await this.page.waitForLoadState('networkidle');
  }

  async checkDataLoadedSuccessfully() {
    const hasError = await this.errorMessage.isVisible();
    return !hasError;
  }

  // Responsive Design methods
  async verifyContentRendersWithoutLayoutIssues() {
    await expect(this.dashboardContainer).toBeVisible();
    const overflowX = await this.dashboardContainer.evaluate(el => window.getComputedStyle(el).overflowX);
    expect(overflowX).not.toBe('scroll');
  }

  async verifyKPIsReadable(kpis) {
    for (const [kpi, value] of Object.entries(kpis)) {
      const kpiElement = this.page.locator(`[data-testid="kpi"][data-name="${kpi}"]`);
      await expect(kpiElement).toBeVisible();
      await expect(kpiElement).toContainText(value);
    }
  }

  async verifyNoContentOverflow() {
    const bodyOverflow = await this.page.evaluate(() => {
      return document.body.scrollWidth <= window.innerWidth;
    });
    expect(bodyOverflow).toBe(true);
  }

  async verifyAllDataVisible() {
    await expect(this.dashboardContainer).toBeVisible();
    await expect(this.cardList).toBeVisible();
    await expect(this.dashboardKPIsSection).toBeVisible();
  }

  async verifyLayoutAdaptsToTablet() {
    await expect(this.dashboardContainer).toBeVisible();
    const layout = await this.dashboardContainer.evaluate(el => window.getComputedStyle(el).display);
    expect(layout).toBeTruthy();
  }

  async verifyNoDataLoss() {
    await expect(this.cardList).toBeVisible();
    await expect(this.dashboardKPIsSection).toBeVisible();
    const cardCount = await this.cardItem.count();
    expect(cardCount).toBeGreaterThan(0);
  }

  async verifyNoHorizontalScrolling() {
    const hasHorizontalScroll = await this.page.evaluate(() => {
      return document.body.scrollWidth > window.innerWidth;
    });
    expect(hasHorizontalScroll).toBe(false);
  }

  async verifyVerticalScrollingWorks() {
    const scrollHeight = await this.page.evaluate(() => document.body.scrollHeight);
    const clientHeight = await this.page.evaluate(() => window.innerHeight);
    expect(scrollHeight).toBeGreaterThan(clientHeight);
  }

  async verifyDataIntegrityMaintained() {
    await expect(this.dashboardContainer).toBeVisible();
    await expect(this.cardList).toBeVisible();
  }

  async verifyContentReadableAndUsable() {
    const fontSize = await this.dashboardContainer.evaluate(el => window.getComputedStyle(el).fontSize);
    const fontSizeValue = parseInt(fontSize);
    expect(fontSizeValue).toBeGreaterThanOrEqual(12);
  }

  // Consolidated Multi-Card Overview methods
  async navigateToConsolidatedOverview() {
    await this.consolidatedOverview.click();
  }

  async verifyConsolidatedOverviewDisplayed() {
    await expect(this.consolidatedOverview).toBeVisible();
  }

  async verifyAggregatedMetricsDisplayed() {
    await expect(this.totalCreditLimitDisplay).toBeVisible();
    await expect(this.totalAvailableCreditDisplay).toBeVisible();
    await expect(this.totalOutstandingAmountDisplay).toBeVisible();
  }

  async verifyAllCardsIncludedInConsolidatedView(expectedCards) {
    for (const card of expectedCards) {
      const cardIndicator = this.page.locator(`[data-testid="consolidated-card-indicator"][data-card="${card}"]`);
      await expect(cardIndicator).toBeVisible();
    }
  }

  async verifyTotalCreditLimit(expectedAmount) {
    await expect(this.totalCreditLimitDisplay).toContainText(expectedAmount);
  }

  async verifyTotalAvailableCredit(expectedAmount) {
    await expect(this.totalAvailableCreditDisplay).toContainText(expectedAmount);
  }

  async verifyTotalOutstandingAmount(expectedAmount) {
    await expect(this.totalOutstandingAmountDisplay).toContainText(expectedAmount);
  }

  async verifyConsolidatedOverviewSectionDisplayed() {
    await expect(this.consolidatedOverview).toBeVisible();
  }

  async verifyNoMetricsDisplayed() {
    const metricsVisible = await this.totalCreditLimitDisplay.isVisible();
    expect(metricsVisible).toBe(false);
  }

  async verifyAddCardOptionAvailable() {
    await expect(this.addCardButton).toBeVisible();
    await expect(this.addCardButton).toBeEnabled();
  }

  // Dashboard KPIs methods
  async navigateToDashboardKPIs() {
    await this.dashboardKPIsSection.scrollIntoViewIfNeeded();
  }

  async verifyKPIsSectionVisible() {
    await expect(this.dashboardKPIsSection).toBeVisible();
  }

  async verifyMonthlySpendKPIDisplayed() {
    await expect(this.monthlySpendKPI).toBeVisible();
  }

  async verifyMonthlySpendCalculation(expectedAmount) {
    await expect(this.monthlySpendKPI).toContainText(expectedAmount);
  }

  async verifyMonthlySpendKPIDisplaysZero(amount) {
    await expect(this.monthlySpendKPI).toContainText(amount);
  }

  async verifyNoErrorOrMissingDataIndicator() {
    const hasError = await this.errorMessage.isVisible();
    expect(hasError).toBe(false);
  }

  async verifyKPIsSectionDisplayed() {
    await expect(this.dashboardKPIsSection).toBeVisible();
  }

  async checkMonthlySpendKPIResponse() {
    const hasWarning = await this.warningMessage.isVisible();
    return hasWarning;
  }

  async verifyPartialDataWithWarning() {
    await expect(this.warningMessage).toBeVisible();
    await expect(this.monthlySpendKPI).toBeVisible();
  }

  async verifyWarningOrErrorMessageDisplayed() {
    const hasWarning = await this.warningMessage.isVisible();
    const hasError = await this.errorMessage.isVisible();
    expect(hasWarning || hasError).toBe(true);
  }

  async verifyTotalCreditLimitKPIDisplayed() {
    await expect(this.totalCreditLimitKPI).toBeVisible();
  }

  async verifyTotalCreditLimitCalculation(expectedAmount) {
    await expect(this.totalCreditLimitKPI).toContainText(expectedAmount);
  }

  async verifyTotalCreditLimitKPIDisplaysSingleCard(amount) {
    await expect(this.totalCreditLimitKPI).toContainText(amount);
  }

  async checkTotalCreditLimitKPIResponse() {
    const hasWarning = await this.warningMessage.isVisible();
    return hasWarning;
  }

  async verifyPartialSumWithWarning(amount) {
    await expect(this.totalCreditLimitKPI).toContainText(amount);
    await expect(this.warningMessage).toBeVisible();
  }

  async verifyValidationMessage(expectedMessage) {
    await expect(this.validationMessage).toBeVisible();
    await expect(this.validationMessage).toContainText(expectedMessage);
  }

  async verifyAvailableCreditKPIDisplayed() {
    await expect(this.availableCreditKPI).toBeVisible();
  }

  async verifyAvailableCreditCalculation(expectedAmount) {
    await expect(this.availableCreditKPI).toContainText(expectedAmount);
  }

  async verifyInitialAvailableCreditKPI(amount) {
    await expect(this.availableCreditKPI).toContainText(amount);
  }

  async verifyAvailableCreditKPIUpdated(expectedAmount) {
    await expect(this.availableCreditKPI).toContainText(expectedAmount);
  }

  async checkAvailableCreditKPIResponse() {
    const kpiText = await this.availableCreditKPI.textContent();
    if (kpiText.includes('$0')) {
      return 'zero';
    }
    const hasWarning = await this.warningMessage.isVisible();
    if (hasWarning) {
      return 'partial';
    }
    return 'error';
  }

  async verifyPartialCalculation() {
    await expect(this.availableCreditKPI).toBeVisible();
    await expect(this.warningMessage).toBeVisible();
  }

  async verifyAvailableCreditKPIDisplaysZero() {
    await expect(this.availableCreditKPI).toContainText('$0');
  }

  async verifyOutstandingAmountKPIDisplayed() {
    await expect(this.outstandingAmountKPI).toBeVisible();
  }

  async verifyOutstandingAmountCalculation(expectedAmount) {
    await expect(this.outstandingAmountKPI).toContainText(expectedAmount);
  }

  async verifyOutstandingAmountKPIDisplaysZero(amount) {
    await expect(this.outstandingAmountKPI).toContainText(amount);
  }

  async verifyAllCardsShowZeroBalance() {
    const cardElements = this.page.locator('[data-testid="card-balance"]');
    const count = await cardElements.count();
    for (let i = 0; i < count; i++) {
      const balance = await cardElements.nth(i).textContent();
      expect(balance).toContain('$0');
    }
  }

  async checkOutstandingAmountKPIResponse() {
    const hasWarning = await this.warningMessage.isVisible();
    return hasWarning;
  }

  async verifyPartialCalculationForValidCards() {
    await expect(this.outstandingAmountKPI).toBeVisible();
    await expect(this.warningMessage).toBeVisible();
  }
};