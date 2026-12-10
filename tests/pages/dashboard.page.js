const { expect } = require('@playwright/test');
const config = require('../../data/config.json');
const logger = require('../../utils/logger');

exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    this.monthlySpendKPI = page.locator('[data-testid="kpi-monthly-spend"]');
    this.totalCreditLimitKPI = page.locator('[data-testid="kpi-total-credit-limit"]');
    this.availableCreditKPI = page.locator('[data-testid="kpi-available-credit"]');
    this.outstandingAmountKPI = page.locator('[data-testid="kpi-outstanding-amount"]');
    this.lastUpdateTimestamp = page.locator('[data-testid="last-updated"]');
    this.warningIndicator = page.locator('.warning-indicator');
    this.refreshButton = page.locator('button[data-testid="refresh"]');
  }

  async navigate() {
    await this.page.goto(config.baseUrl + '/dashboard');
    await expect(this.page).toHaveURL(/\/dashboard/);
    await this.page.waitForLoadState('networkidle');
    logger.info('Navigated to dashboard');
  }

  async refresh() {
    await this.page.reload();
    await this.page.waitForLoadState('networkidle');
    logger.info('Dashboard refreshed');
  }

  async getMonthlySpend() {
    await expect(this.monthlySpendKPI).toBeVisible();
    const text = await this.monthlySpendKPI.textContent();
    const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
    logger.info(`Monthly spend retrieved: $${amount}`);
    return amount;
  }

  async getTotalCreditLimit() {
    await expect(this.totalCreditLimitKPI).toBeVisible();
    const text = await this.totalCreditLimitKPI.textContent();
    const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
    logger.info(`Total credit limit retrieved: $${amount}`);
    return amount;
  }

  async getAvailableCredit() {
    await expect(this.availableCreditKPI).toBeVisible();
    const text = await this.availableCreditKPI.textContent();
    const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
    logger.info(`Available credit retrieved: $${amount}`);
    return amount;
  }

  async getOutstandingAmount() {
    await expect(this.outstandingAmountKPI).toBeVisible();
    const text = await this.outstandingAmountKPI.textContent();
    const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
    logger.info(`Outstanding amount retrieved: $${amount}`);
    return amount;
  }

  async getLastUpdateTimestamp() {
    await expect(this.lastUpdateTimestamp).toBeVisible();
    const timestamp = await this.lastUpdateTimestamp.textContent();
    logger.info(`Last update timestamp: ${timestamp}`);
    return timestamp.trim();
  }

  async getWarningText() {
    await expect(this.warningIndicator).toBeVisible();
    const text = await this.warningIndicator.textContent();
    logger.info(`Warning text: ${text}`);
    return text;
  }

  async simulateTransaction(amount, cardId) {
    await this.page.evaluate(({ amt, card }) => {
      return fetch('/api/transactions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount: amt, cardId: card })
      });
    }, { amt: amount, card: cardId });
    logger.info(`Simulated transaction: $${amount} on card ${cardId}`);
  }

  async simulateDelayedTransaction(amount, delayMs) {
    await this.page.evaluate(({ amt, delay }) => {
      return new Promise(resolve => {
        setTimeout(() => {
          fetch('/api/transactions', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ amount: amt })
          }).then(resolve);
        }, delay);
      });
    }, { amt: amount, delay: delayMs });
    logger.info(`Simulated delayed transaction: $${amount} with ${delayMs}ms delay`);
  }

  async getCardAvailableCredit(cardIdentifier) {
    const cardCredit = this.page.locator(`[data-card="${cardIdentifier}"] [data-testid="available-credit"]`);
    await expect(cardCredit).toBeVisible();
    const text = await cardCredit.textContent();
    const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
    logger.info(`Card ${cardIdentifier} available credit: $${amount}`);
    return amount;
  }
};