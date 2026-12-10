const { expect } = require('@playwright/test');

/**
 * TransactionDetailPage - Page Object for Transaction Detail View
 * Handles individual transaction detail display and navigation
 */
exports.TransactionDetailPage = class TransactionDetailPage {
  constructor(page) {
    this.page = page;
    
    // Locators - Transaction Details
    this.transactionId = page.locator('.transaction-id, [data-testid="transaction-id"]');
    this.dateTime = page.locator('.transaction-date, [data-testid="transaction-date"]');
    this.merchantName = page.locator('.merchant-name, [data-testid="merchant-name"]');
    this.description = page.locator('.transaction-description, [data-testid="transaction-description"]');
    this.category = page.locator('.transaction-category, [data-testid="transaction-category"]');
    this.cardDetails = page.locator('.card-details, [data-testid="card-details"]');
    this.amount = page.locator('.transaction-amount, [data-testid="transaction-amount"]');
    this.currency = page.locator('.transaction-currency, [data-testid="transaction-currency"]');
    this.status = page.locator('.transaction-status, [data-testid="transaction-status"]');
    
    // Locators - Navigation and Errors
    this.backToTransactionsLink = page.locator('a:has-text("Back to Transactions"), button:has-text("Back"), [data-testid="back-link"]');
    this.errorMessage = page.locator('.error-message, .alert-danger, [data-testid="error-message"]');
    this.stackTrace = page.locator('pre, .stack-trace, code');
  }

  /**
   * Navigate to transaction detail page
   * @param {string} transactionId - Transaction ID
   */
  async navigateToTransaction(transactionId) {
    await this.page.goto(`/transactions/${transactionId}`);
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get error message
   * @returns {Promise<string>} Error message text
   */
  async getErrorMessage() {
    await expect(this.errorMessage).toBeVisible();
    return await this.errorMessage.textContent();
  }

  /**
   * Check if stack trace is present (indicates broken page)
   * @returns {Promise<boolean>} True if stack trace is visible
   */
  async hasStackTrace() {
    try {
      await expect(this.stackTrace).toBeVisible({ timeout: 2000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Click back to transactions link
   */
  async clickBackToTransactions() {
    await this.backToTransactionsLink.click();
    await this.page.waitForLoadState('networkidle');
  }
};
