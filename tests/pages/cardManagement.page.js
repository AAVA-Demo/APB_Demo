const { expect } = require('@playwright/test');
const config = require('../../data/config.json');
const logger = require('../../utils/logger');

exports.CardManagementPage = class CardManagementPage {
  constructor(page) {
    this.page = page;
    this.cardList = page.locator('.card-list');
    this.cardItems = page.locator('.card-item');
    this.errorMessage = page.locator('.error-message');
    this.comparisonButton = page.locator('button[data-testid="compare-cards"]');
    this.comparisonChart = page.locator('.comparison-chart');
    this.backToListButton = page.locator('button[data-testid="back-to-list"]');
  }

  async navigate() {
    await this.page.goto(config.baseUrl + '/cards');
    await expect(this.page).toHaveURL(/\/cards/);
    await this.page.waitForLoadState('networkidle');
    logger.info('Navigated to card management page');
  }

  async navigateToComparison() {
    await this.page.goto(config.baseUrl + '/cards/comparison');
    await expect(this.page).toHaveURL(/\/cards\/comparison/);
    await this.page.waitForLoadState('networkidle');
    logger.info('Navigated to card comparison page');
  }

  async getCardCount() {
    const count = await this.cardItems.count();
    logger.info(`Card count: ${count}`);
    return count;
  }

  async getAllMaskedCardNumbers() {
    const cards = await this.cardItems.all();
    const numbers = [];
    for (const card of cards) {
      const numberElement = card.locator('.card-number');
      const number = await numberElement.textContent();
      numbers.push(number.trim());
    }
    logger.info(`Retrieved ${numbers.length} masked card numbers`);
    return numbers;
  }

  async getAllAvailableCredits() {
    const cards = await this.cardItems.all();
    const credits = [];
    for (const card of cards) {
      const creditElement = card.locator('[data-testid="available-credit"]');
      const text = await creditElement.textContent();
      const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
      credits.push(amount);
    }
    logger.info(`Retrieved available credits: ${credits}`);
    return credits;
  }

  async getAllCreditLimits() {
    const cards = await this.cardItems.all();
    const limits = [];
    for (const card of cards) {
      const limitElement = card.locator('[data-testid="credit-limit"]');
      const text = await limitElement.textContent();
      const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
      limits.push(amount);
    }
    logger.info(`Retrieved credit limits: ${limits}`);
    return limits;
  }

  async getErrorMessageText() {
    await expect(this.errorMessage).toBeVisible();
    const text = await this.errorMessage.textContent();
    logger.info(`Error message: ${text}`);
    return text;
  }

  async getActiveCards() {
    const activeCards = await this.page.locator('.card-item.active').all();
    logger.info(`Found ${activeCards.length} active cards`);
    return activeCards;
  }

  async getInactiveCards() {
    const inactiveCards = await this.page.locator('.card-item.inactive').all();
    logger.info(`Found ${inactiveCards.length} inactive cards`);
    return inactiveCards;
  }

  async getActiveCardBalances() {
    const activeCards = await this.getActiveCards();
    const balances = [];
    for (const card of activeCards) {
      const availableText = await card.locator('[data-testid="available-credit"]').textContent();
      const limitText = await card.locator('[data-testid="credit-limit"]').textContent();
      balances.push({
        available: parseFloat(availableText.replace(/[^0-9.]/g, '')),
        limit: parseFloat(limitText.replace(/[^0-9.]/g, ''))
      });
    }
    logger.info(`Retrieved active card balances: ${JSON.stringify(balances)}`);
    return balances;
  }

  async getInactiveCardBalances() {
    const inactiveCards = await this.getInactiveCards();
    const balances = [];
    for (const card of inactiveCards) {
      const availableText = await card.locator('[data-testid="available-credit"]').textContent();
      const limitText = await card.locator('[data-testid="credit-limit"]').textContent();
      const statusText = await card.locator('.card-status').textContent();
      balances.push({
        available: parseFloat(availableText.replace(/[^0-9.]/g, '')),
        limit: parseFloat(limitText.replace(/[^0-9.]/g, '')),
        status: statusText.trim()
      });
    }
    logger.info(`Retrieved inactive card balances: ${JSON.stringify(balances)}`);
    return balances;
  }

  async getComparisonCardCount() {
    const cards = await this.page.locator('.comparison-card-item').count();
    logger.info(`Comparison card count: ${cards}`);
    return cards;
  }

  async getCardSpendingByCategory(cardIdentifier) {
    const cardRow = this.page.locator(`[data-card="${cardIdentifier}"]`);
    await expect(cardRow).toBeVisible();
    
    const categories = await cardRow.locator('.category-item').all();
    const spending = {};
    let total = 0;
    
    for (const category of categories) {
      const name = await category.locator('.category-name').textContent();
      const amountText = await category.locator('.category-amount').textContent();
      const amount = parseFloat(amountText.replace(/[^0-9.]/g, ''));
      spending[name.trim()] = amount;
      total += amount;
    }
    
    spending.total = total;
    logger.info(`${cardIdentifier} spending: ${JSON.stringify(spending)}`);
    return spending;
  }

  async getAllCardTotalSpends() {
    const cards = await this.page.locator('.comparison-card-item').all();
    const totals = [];
    for (const card of cards) {
      const totalElement = card.locator('[data-testid="total-spend"]');
      const text = await totalElement.textContent();
      const amount = parseFloat(text.replace(/[^0-9.]/g, ''));
      totals.push(amount);
    }
    logger.info(`All card total spends: ${totals}`);
    return totals;
  }

  async getComparisonChartState() {
    const chartClass = await this.comparisonChart.getAttribute('class');
    logger.info(`Comparison chart state: ${chartClass}`);
    return chartClass;
  }

  async clickBackToCardList() {
    await this.backToListButton.click();
    logger.info('Clicked back to card list button');
  }

  async getCardComparisonDetails(cardIdentifier) {
    const cardRow = this.page.locator(`[data-card="${cardIdentifier}"]`);
    await expect(cardRow).toBeVisible();
    
    const transactionCountText = await cardRow.locator('[data-testid="transaction-count"]').textContent();
    const totalSpendText = await cardRow.locator('[data-testid="total-spend"]').textContent();
    const categoryCountText = await cardRow.locator('[data-testid="category-count"]').textContent();
    
    const details = {
      transactionCount: parseInt(transactionCountText.replace(/[^0-9]/g, '')),
      totalSpend: parseFloat(totalSpendText.replace(/[^0-9.]/g, '')),
      categoryCount: parseInt(categoryCountText.replace(/[^0-9]/g, ''))
    };
    
    logger.info(`${cardIdentifier} comparison details: ${JSON.stringify(details)}`);
    return details;
  }

  async getComparisonChartData() {
    const dataPoints = await this.page.locator('.chart-data-point').all();
    const data = [];
    for (const point of dataPoints) {
      const value = await point.getAttribute('data-value');
      data.push(parseFloat(value));
    }
    logger.info(`Comparison chart data: ${data}`);
    return data;
  }
};