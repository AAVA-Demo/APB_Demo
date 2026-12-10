const { expect } = require('@playwright/test');

/**
 * TransactionsPage - Page Object for Transaction List, Search, and Filters
 * Handles transaction listing, search, filtering, and pagination
 */
exports.TransactionsPage = class TransactionsPage {
  constructor(page) {
    this.page = page;
    
    // Locators - Search and Filters
    this.searchInput = page.locator('input[type="search"], input[placeholder*="search" i], [data-testid="search-input"]');
    this.searchButton = page.locator('button:has-text("Search"), button[type="submit"], [data-testid="search-button"]');
    this.categoryDropdown = page.locator('select[name="category"], [data-testid="category-filter"]');
    this.dateFromInput = page.locator('input[name="dateFrom"], [data-testid="date-from"]');
    this.dateToInput = page.locator('input[name="dateTo"], [data-testid="date-to"]');
    this.cardDropdown = page.locator('select[name="card"], [data-testid="card-filter"]');
    this.applyFiltersButton = page.locator('button:has-text("Apply Filters"), button:has-text("Filter"), [data-testid="apply-filters"]');
    
    // Locators - Transaction List
    this.transactionTable = page.locator('table, .transaction-list, [data-testid="transaction-table"]');
    this.transactionRows = page.locator('tbody tr, .transaction-row, [data-testid="transaction-row"]');
    this.noResultsMessage = page.locator('.no-results, .empty-state, [data-testid="no-results"]');
    
    // Locators - Pagination
    this.paginationControls = page.locator('.pagination, [data-testid="pagination"]');
    this.pageButtons = page.locator('.pagination button, .pagination a');
    this.nextButton = page.locator('button:has-text("Next"), .pagination .next');
    this.previousButton = page.locator('button:has-text("Previous"), .pagination .previous');
  }

  /**
   * Navigate to transactions page
   */
  async navigate() {
    await this.page.goto('/transactions');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Enter search text
   * @param {string} searchText - Text to search
   */
  async enterSearchText(searchText) {
    await expect(this.searchInput).toBeVisible();
    await this.searchInput.fill(searchText);
  }

  /**
   * Click search button
   */
  async clickSearchButton() {
    await this.searchButton.click();
  }

  /**
   * Wait for search results to load
   */
  async waitForSearchResults() {
    await this.page.waitForLoadState('networkidle', { timeout: 5000 });
  }

  /**
   * Get all transactions from current page
   * @returns {Promise<Array>} Array of transaction objects
   */
  async getAllTransactions() {
    await expect(this.transactionRows.first()).toBeVisible({ timeout: 5000 });
    const count = await this.transactionRows.count();
    const transactions = [];
    
    for (let i = 0; i < count; i++) {
      const row = this.transactionRows.nth(i);
      const cells = row.locator('td');
      
      transactions.push({
        date: await cells.nth(0).textContent(),
        merchant: await cells.nth(1).textContent(),
        category: await cells.nth(2).textContent(),
        cardName: await cells.nth(3).textContent(),
        amount: await cells.nth(4).textContent(),
        status: await cells.nth(5).textContent()
      });
    }
    
    return transactions;
  }

  /**
   * Get transaction count
   * @returns {Promise<number>} Number of transactions
   */
  async getTransactionCount() {
    try {
      return await this.transactionRows.count();
    } catch {
      return 0;
    }
  }

  /**
   * Get no results message
   * @returns {Promise<string>} Message text
   */
  async getNoResultsMessage() {
    await expect(this.noResultsMessage).toBeVisible();
    return await this.noResultsMessage.textContent();
  }

  /**
   * Select category filter
   * @param {string} category - Category name
   */
  async selectCategory(category) {
    await expect(this.categoryDropdown).toBeVisible();
    await this.categoryDropdown.selectOption({ label: category });
  }

  /**
   * Select date range filter
   * @param {string} dateFrom - Start date (YYYY-MM-DD)
   * @param {string} dateTo - End date (YYYY-MM-DD)
   */
  async selectDateRange(dateFrom, dateTo) {
    await expect(this.dateFromInput).toBeVisible();
    await this.dateFromInput.fill(dateFrom);
    await this.dateToInput.fill(dateTo);
  }

  /**
   * Select card filter
   * @param {string} cardName - Card name
   */
  async selectCard(cardName) {
    await expect(this.cardDropdown).toBeVisible();
    await this.cardDropdown.selectOption({ label: cardName });
  }

  /**
   * Click apply filters button
   */
  async clickApplyFilters() {
    await this.applyFiltersButton.click();
  }

  /**
   * Wait for filtered results
   */
  async waitForFilteredResults() {
    await this.page.waitForLoadState('networkidle', { timeout: 5000 });
  }

  /**
   * Check if pagination is visible
   * @returns {Promise<boolean>} True if pagination is visible
   */
  async isPaginationVisible() {
    try {
      await expect(this.paginationControls).toBeVisible({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get transaction by index
   * @param {number} index - Transaction index
   * @returns {Promise<Object>} Transaction object
   */
  async getTransactionByIndex(index) {
    const row = this.transactionRows.nth(index);
    await expect(row).toBeVisible();
    const cells = row.locator('td');
    
    return {
      date: await cells.nth(0).textContent(),
      merchant: await cells.nth(1).textContent(),
      category: await cells.nth(2).textContent(),
      cardName: await cells.nth(3).textContent(),
      amount: await cells.nth(4).textContent(),
      status: await cells.nth(5).textContent()
    };
  }

  /**
   * Get total pages
   * @returns {Promise<number>} Total number of pages
   */
  async getTotalPages() {
    const paginationText = await this.paginationControls.textContent();
    const match = paginationText.match(/of\s+(\d+)/i);
    return match ? parseInt(match[1]) : 1;
  }

  /**
   * Go to specific page
   * @param {number} pageNumber - Page number
   */
  async goToPage(pageNumber) {
    const pageButton = this.page.locator(`button:has-text("${pageNumber}"), a:has-text("${pageNumber}")`);
    await pageButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if page is active
   * @param {number} pageNumber - Page number
   * @returns {Promise<boolean>} True if page is active
   */
  async isPageActive(pageNumber) {
    const pageButton = this.page.locator(`button:has-text("${pageNumber}"), a:has-text("${pageNumber}")`);
    const className = await pageButton.getAttribute('class');
    return className.includes('active') || className.includes('current');
  }

  /**
   * Click next page button
   */
  async clickNextPage() {
    await this.nextButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Click previous page button
   */
  async clickPreviousPage() {
    await this.previousButton.click();
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Check if next button is disabled
   * @returns {Promise<boolean>} True if disabled
   */
  async isNextButtonDisabled() {
    const isDisabled = await this.nextButton.getAttribute('disabled');
    const className = await this.nextButton.getAttribute('class');
    return isDisabled !== null || (className && className.includes('disabled'));
  }

  /**
   * Click transaction by ID
   * @param {string} transactionId - Transaction ID
   */
  async clickTransactionById(transactionId) {
    const transactionLink = this.page.locator(`a[href*="${transactionId}"], tr:has-text("${transactionId}")`);
    await transactionLink.click();
    await this.page.waitForLoadState('networkidle');
  }
};
