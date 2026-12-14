const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger');

exports.TransactionsPage = class TransactionsPage {
  constructor(page) {
    this.page = page;

    // Transactions view root
    this.transactionsViewRoot = page.locator('#transactions-view-root');

    // Filters
    this.currentMonthFilterToggle = page.locator('[data-test="filter-current-month"]');

    // Transaction list rows
    this.transactionRows = page.locator('[data-test="transaction-row"]');
    this.transactionAmountCell = this.transactionRows.locator('[data-test="transaction-amount"]');
    this.transactionCardNameCell = this.transactionRows.locator('[data-test="transaction-card-name"]');

    // Empty state indicator
    this.noTransactionsMessage = page.locator('[data-test="no-transactions-message"]');
  }

  async assertTransactionsViewVisible() {
    logger.info('Asserting Transactions view is visible');
    await expect(this.transactionsViewRoot).toBeVisible();
  }

  async applyCurrentMonthFilter() {
    logger.info('Applying current month filter in Transactions view');
    await expect(this.currentMonthFilterToggle).toBeVisible();
    await this.currentMonthFilterToggle.click();
  }

  async getMonthlyTransactionsSummaryForAllCards() {
    logger.info('Retrieving monthly transactions summary for all cards');
    await this.assertTransactionsViewVisible();
    await this.applyCurrentMonthFilter();

    const rowsCount = await this.transactionRows.count();
    let totalAmount = 0;
    for (let i = 0; i < rowsCount; i++) {
      const row = this.transactionRows.nth(i);
      const amountText = await row.locator('[data-test="transaction-amount"]').textContent();
      const amount = Number(amountText?.replace(/[^0-9.-]/g, ''));
      totalAmount += amount;
    }

    logger.info(`Total monthly transaction amount across all cards: ${totalAmount}`);
    return {
      totalAmount,
      rowsCount,
    };
  }

  async getMonthlyTransactionsSummaryForSingleCard() {
    logger.info('Retrieving monthly transactions summary for single card profile');
    await this.assertTransactionsViewVisible();
    await this.applyCurrentMonthFilter();

    const rowsCount = await this.transactionRows.count();
    let totalAmount = 0;
    for (let i = 0; i < rowsCount; i++) {
      const row = this.transactionRows.nth(i);
      const amountText = await row.locator('[data-test="transaction-amount"]').textContent();
      const amount = Number(amountText?.replace(/[^0-9.-]/g, ''));
      totalAmount += amount;
    }

    logger.info(`Total monthly transaction amount for single card: ${totalAmount}`);
    return {
      totalAmount,
      rowsCount,
    };
  }

  async getMonthlyTransactionsSummaryForCard(cardName) {
    logger.info(`Retrieving monthly transactions summary for card: ${cardName}`);
    await this.assertTransactionsViewVisible();
    await this.applyCurrentMonthFilter();

    const rowsCount = await this.transactionRows.count();
    let totalAmount = 0;
    for (let i = 0; i < rowsCount; i++) {
      const row = this.transactionRows.nth(i);
      const cardNameText = await row.locator('[data-test="transaction-card-name"]').textContent();
      if (cardNameText?.trim() === cardName) {
        const amountText = await row.locator('[data-test="transaction-amount"]').textContent();
        const amount = Number(amountText?.replace(/[^0-9.-]/g, ''));
        totalAmount += amount;
      }
    }

    logger.info(`Total monthly transaction amount for card ${cardName}: ${totalAmount}`);
    return {
      totalAmount,
    };
  }

  async assertNoTransactionsForCurrentMonth() {
    logger.info('Asserting no transactions are displayed for current month');
    await this.applyCurrentMonthFilter();
    const rowsCount = await this.transactionRows.count();
    if (rowsCount === 0) {
      await expect(this.noTransactionsMessage).toBeVisible();
    }
    expect(rowsCount).toBe(0);
  }
};
