const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { TransactionsPage } = require('./pages/transactions.page');
const { TransactionDetailPage } = require('./pages/transactionDetail.page');

/**
 * Test Suite: Transaction Management and Display
 * Test Cases: QE-10955 (Search/Filter), QE-10953 (List/Detail)
 * Feature: Transaction filtering, search, list, and detail views
 */

test.describe('Transaction Filtering and Search', () => {
  let loginPage;
  let transactionsPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    transactionsPage = new TransactionsPage(page);
    await loginPage.navigate();
    await loginPage.login('testuser', 'Pass@123');
    await transactionsPage.navigate();
  });

  /**
   * Test Case ID: QE-10955 TS-001 TC-001
   * Description: Verify search returns matching transactions within 500ms
   * Test Data: Merchant Name: Starbucks
   * Expected: Results returned within 500ms with accurate details
   */
  test('TC-001: Verify search functionality returns matching transactions within 500ms for valid merchant name', async ({ page }) => {
    // Step 2: Enter valid merchant name
    await transactionsPage.enterSearchText('Starbucks');

    // Step 3-5: Record timestamps and trigger search
    const startTime = Date.now();
    await transactionsPage.clickSearchButton();
    await transactionsPage.waitForSearchResults();
    const endTime = Date.now();

    // Step 6: Verify response time is within 500ms
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThanOrEqual(500);

    // Step 7: Verify all returned transactions contain 'Starbucks'
    const transactions = await transactionsPage.getAllTransactions();
    transactions.forEach(transaction => {
      expect(transaction.merchant.toLowerCase()).toContain('starbucks');
    });

    // Step 8: Verify transaction details are accurate
    const firstTransaction = transactions[0];
    expect(firstTransaction.date).toBeTruthy();
    expect(firstTransaction.amount).toBeTruthy();
    expect(firstTransaction.category).toBeTruthy();
  });

  /**
   * Test Case ID: QE-10955 TS-002 TC-001
   * Description: Verify appropriate message when search matches no transactions
   * Test Data: Search Term: XYZ123NonExistent
   * Expected: Empty result with informational message within 500ms
   */
  test('TC-002: Verify appropriate message is displayed when search term matches no transactions', async ({ page }) => {
    // Step 2: Enter non-existent search term
    await transactionsPage.enterSearchText('XYZ123NonExistent');

    // Step 3-5: Record timestamps and trigger search
    const startTime = Date.now();
    await transactionsPage.clickSearchButton();
    await transactionsPage.waitForSearchResults();
    const endTime = Date.now();

    // Step 6: Verify response time is within 500ms
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThanOrEqual(500);

    // Step 7: Verify empty result set
    const transactionCount = await transactionsPage.getTransactionCount();
    expect(transactionCount).toBe(0);

    // Step 8: Verify appropriate message is displayed
    const message = await transactionsPage.getNoResultsMessage();
    expect(message).toContain('No transactions found matching your search criteria');
  });

  /**
   * Test Case ID: QE-10955 TS-003 TC-001
   * Description: Verify multiple filters return accurate results with pagination
   * Test Data: Category: Food & Dining, Date: Jan 2024, Card: Visa Gold
   * Expected: Filtered results within 500ms with pagination support
   */
  test('TC-003: Verify multiple filters applied simultaneously return accurate results with pagination support', async ({ page }) => {
    // Step 2: Select category filter
    await transactionsPage.selectCategory('Food & Dining');

    // Step 3: Select date range filter
    await transactionsPage.selectDateRange('2024-01-01', '2024-01-31');

    // Step 4: Select card filter
    await transactionsPage.selectCard('Visa Gold');

    // Step 5-7: Record timestamps and apply filters
    const startTime = Date.now();
    await transactionsPage.clickApplyFilters();
    await transactionsPage.waitForFilteredResults();
    const endTime = Date.now();

    // Step 8: Verify response time is within 500ms
    const responseTime = endTime - startTime;
    expect(responseTime).toBeLessThanOrEqual(500);

    // Step 9: Verify all transactions match category
    const transactions = await transactionsPage.getAllTransactions();
    transactions.forEach(transaction => {
      expect(transaction.category).toBe('Food & Dining');
    });

    // Step 10: Verify all transactions are within date range
    transactions.forEach(transaction => {
      const txnDate = new Date(transaction.date);
      expect(txnDate >= new Date('2024-01-01')).toBe(true);
      expect(txnDate <= new Date('2024-01-31')).toBe(true);
    });

    // Step 11: Verify all transactions are from Visa Gold card
    transactions.forEach(transaction => {
      expect(transaction.cardName).toBe('Visa Gold');
    });

    // Step 12: Verify pagination controls are functional
    const isPaginationVisible = await transactionsPage.isPaginationVisible();
    expect(isPaginationVisible).toBe(true);
  });
});

test.describe('Transaction List and Detail View', () => {
  let loginPage;
  let transactionsPage;
  let transactionDetailPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    transactionsPage = new TransactionsPage(page);
    transactionDetailPage = new TransactionDetailPage(page);
    await loginPage.navigate();
  });

  /**
   * Test Case ID: QE-10953 TS-001 TC-001
   * Description: Verify paginated transaction list with functional controls
   * Test Data: Username: testuser_150txns, 150 transactions, 25 per page
   * Expected: Pagination displays 6 pages with 25 transactions each
   */
  test('TC-001: Verify paginated transaction list displays accurate details with functional pagination controls', async ({ page }) => {
    // Step 2: Login with user having 150 transactions
    await loginPage.login('testuser_150txns', 'Pass@123');
    await transactionsPage.navigate();

    // Step 3: Verify first page displays 25 transactions
    const transactionCount = await transactionsPage.getTransactionCount();
    expect(transactionCount).toBe(25);

    // Step 4: Verify transaction details are accurate
    const firstTransaction = await transactionsPage.getTransactionByIndex(0);
    expect(firstTransaction.date).toBeTruthy();
    expect(firstTransaction.merchant).toBeTruthy();
    expect(firstTransaction.amount).toBeTruthy();
    expect(firstTransaction.category).toBeTruthy();
    expect(firstTransaction.cardName).toBeTruthy();
    expect(firstTransaction.status).toBeTruthy();

    // Step 5: Verify pagination controls are displayed
    await expect(transactionsPage.paginationControls).toBeVisible();
    const totalPages = await transactionsPage.getTotalPages();
    expect(totalPages).toBe(6);

    // Step 6-7: Navigate to page 2
    await transactionsPage.goToPage(2);
    const isPage2Active = await transactionsPage.isPageActive(2);
    expect(isPage2Active).toBe(true);

    // Step 8: Click Next button to navigate to page 3
    await transactionsPage.clickNextPage();
    const isPage3Active = await transactionsPage.isPageActive(3);
    expect(isPage3Active).toBe(true);

    // Step 9-10: Navigate to last page and verify Next is disabled
    await transactionsPage.goToPage(6);
    const isNextDisabled = await transactionsPage.isNextButtonDisabled();
    expect(isNextDisabled).toBe(true);

    // Step 11: Click Previous to navigate to page 5
    await transactionsPage.clickPreviousPage();
    const isPage5Active = await transactionsPage.isPageActive(5);
    expect(isPage5Active).toBe(true);
  });

  /**
   * Test Case ID: QE-10953 TS-002 TC-001
   * Description: Verify 404 error for non-existent transaction
   * Test Data: Transaction ID: 99999999
   * Expected: User-friendly 404 message displayed
   */
  test('TC-002: Verify 404 error with user-friendly message when attempting to view non-existent transaction', async ({ page }) => {
    // Step 2: Login
    await loginPage.login('testuser', 'Pass@123');

    // Step 3: Navigate to non-existent transaction detail page
    await transactionDetailPage.navigateToTransaction('99999999');

    // Step 4: Verify 404 error status
    const response = await page.waitForResponse(response => 
      response.url().includes('/transactions/99999999') && response.status() === 404
    );
    expect(response.status()).toBe(404);

    // Step 5: Verify user-friendly error message
    const errorMessage = await transactionDetailPage.getErrorMessage();
    expect(errorMessage).toContain('Transaction not found or no longer available');

    // Step 6: Verify no broken page or system error
    const hasStackTrace = await transactionDetailPage.hasStackTrace();
    expect(hasStackTrace).toBe(false);

    // Step 7: Verify navigation option is provided
    await expect(transactionDetailPage.backToTransactionsLink).toBeVisible();
  });

  /**
   * Test Case ID: QE-10953 TS-003 TC-001
   * Description: Verify transaction detail view displays comprehensive information
   * Test Data: Transaction ID: TXN-12345
   * Expected: All transaction details displayed with back navigation
   */
  test('TC-003: Verify transaction detail view displays comprehensive information with navigation back to list', async ({ page }) => {
    // Step 2: Login
    await loginPage.login('testuser', 'Pass@123');
    await transactionsPage.navigate();

    // Step 3: Click on specific transaction
    await transactionsPage.clickTransactionById('TXN-12345');

    // Step 4-12: Verify all transaction details are displayed
    await expect(transactionDetailPage.transactionId).toHaveText('TXN-12345');
    await expect(transactionDetailPage.dateTime).toContainText('January 15, 2024');
    await expect(transactionDetailPage.merchantName).toHaveText('Starbucks Coffee');
    await expect(transactionDetailPage.description).toHaveText('Coffee and pastry purchase');
    await expect(transactionDetailPage.category).toHaveText('Food & Dining');
    await expect(transactionDetailPage.cardDetails).toContainText('Visa Gold');
    await expect(transactionDetailPage.cardDetails).toContainText('**** 1234');
    await expect(transactionDetailPage.amount).toHaveText('$12.50 USD');
    await expect(transactionDetailPage.currency).toHaveText('USD');
    await expect(transactionDetailPage.status).toHaveText('Posted');

    // Step 13: Verify Back to Transactions link is present
    await expect(transactionDetailPage.backToTransactionsLink).toBeVisible();

    // Step 14: Click Back to Transactions link
    await transactionDetailPage.clickBackToTransactions();
    await expect(page).toHaveURL(/transactions$/);
  });
});
