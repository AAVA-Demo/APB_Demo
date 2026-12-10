const { expect } = require('@playwright/test');
const { Logger } = require('../../utils/logger');

exports.CardManagementPage = class CardManagementPage {
  constructor(page) {
    this.page = page;
    this.myCardsLink = page.locator('a[href*="cards"], a:has-text("My Cards")');
    this.cardPanels = page.locator('.card-panel, [class*="card-tile"], [data-testid="card-item"]');
    this.emptyStateMessage = page.locator('.empty-state, [data-testid="empty-state"]');
    this.addCardButton = page.locator('button:has-text("Add Card"), [data-testid="add-card-btn"]');
    this.searchBox = page.locator('input[placeholder*="Search"], [data-testid="search-cards"]');
    this.cardDetailContainer = page.locator('.card-detail-container, [data-testid="card-detail"]');
    this.errorMessage = page.locator('.alert-danger, .error-message');
    this.returnButton = page.locator('button:has-text("Back"), button:has-text("Return")');
  }

  async navigateToMyCards() {
    await this.myCardsLink.click();
    await this.page.waitForLoadState('networkidle');
    Logger.info('Navigated to My Cards page');
  }

  async getCardCount() {
    await this.page.waitForSelector('.card-panel, [class*="card-tile"]', { timeout: 10000 });
    return await this.cardPanels.count();
  }

  async getCardDetails(index) {
    const card = this.cardPanels.nth(index);
    await expect(card).toBeVisible();
    const text = await card.textContent();
    return {
      name: this.extractCardName(text),
      lastFourDigits: this.extractLastFourDigits(text),
      issuer: this.extractIssuer(text),
      balance: this.extractCurrency(text, 'Balance'),
      limit: this.extractCurrency(text, 'Limit'),
      utilization: this.extractUtilization(text)
    };
  }

  extractCardName(text) {
    const match = text.match(/(Visa|MasterCard|Amex)\s*(\w+)?/);
    return match ? match[0] : '';
  }

  extractLastFourDigits(text) {
    const match = text.match(/\*\*\*\*\s*\d{4}/);
    return match ? match[0] : '';
  }

  extractIssuer(text) {
    const match = text.match(/(HDFC|ICICI|SBI|Axis|American Express)\s*Bank/);
    return match ? match[0] : '';
  }

  extractCurrency(text, keyword) {
    const regex = new RegExp(`${keyword}[:\s]*₹[\\d,]+\\.\\d{2}`);
    const match = text.match(regex);
    if (match) {
      const currMatch = match[0].match(/₹[\d,]+\.\d{2}/);
      return currMatch ? currMatch[0] : '';
    }
    return '';
  }

  extractUtilization(text) {
    const match = text.match(/\d+%/);
    return match ? match[0] : '';
  }

  async getEmptyStateMessage() {
    await expect(this.emptyStateMessage).toBeVisible();
    return await this.emptyStateMessage.textContent();
  }

  async isAddCardButtonVisible() {
    return await this.addCardButton.isVisible();
  }

  async isAddCardButtonClickable() {
    await expect(this.addCardButton).toBeEnabled();
    return true;
  }

  async verifyNoUIErrors() {
    const errors = this.page.locator('.error, [class*="error"]');
    const count = await errors.count();
    expect(count).toBe(0);
    Logger.info('No UI errors detected');
  }

  async waitForAllCardsLoaded() {
    await this.page.waitForSelector('.card-panel', { timeout: 10000 });
    await this.page.waitForLoadState('networkidle');
  }

  async verifyScrollResponsiveness() {
    const scrollable = await this.page.evaluate(() => {
      return document.documentElement.scrollHeight > document.documentElement.clientHeight;
    });
    if (scrollable) {
      await this.page.evaluate(() => window.scrollTo(0, 100));
      await this.page.waitForTimeout(100);
      await this.page.evaluate(() => window.scrollTo(0, 0));
    }
    return true;
  }

  async isSearchBoxVisible() {
    return await this.searchBox.isVisible();
  }

  async searchCards(searchTerm) {
    await this.searchBox.fill(searchTerm);
    await this.page.waitForTimeout(500);
    Logger.info(`Searched for: ${searchTerm}`);
  }

  async clearSearch() {
    await this.searchBox.clear();
    await this.page.waitForTimeout(500);
    Logger.info('Search cleared');
  }

  async selectCard(index) {
    const card = this.cardPanels.nth(index);
    await card.click();
    Logger.info(`Selected card at index ${index}`);
  }

  async selectCardByNumber(lastFourDigits) {
    const card = this.page.locator(`.card-panel:has-text("${lastFourDigits}")`);
    await card.click();
    Logger.info(`Selected card with number ${lastFourDigits}`);
  }

  async waitForCardDetailPage() {
    await this.page.waitForSelector('.card-detail-container', { timeout: 10000 });
    await this.page.waitForLoadState('networkidle');
  }

  async isCardDetailPageLoaded() {
    return await this.cardDetailContainer.isVisible();
  }

  async getCreditLimitOnDetail() {
    const text = await this.cardDetailContainer.textContent();
    return this.extractCurrency(text, 'Credit Limit');
  }

  async getAvailableCreditOnDetail() {
    const text = await this.cardDetailContainer.textContent();
    return this.extractCurrency(text, 'Available');
  }

  async getCurrentBalanceOnDetail() {
    const text = await this.cardDetailContainer.textContent();
    return this.extractCurrency(text, 'Balance');
  }

  async getUtilizationOnDetail() {
    const text = await this.cardDetailContainer.textContent();
    const match = text.match(/\d+%/);
    return match ? match[0] : '';
  }

  async isSpendingBreakdownVisible() {
    const breakdown = this.page.locator('[data-testid="spending-breakdown"], .spending-breakdown');
    return await breakdown.isVisible();
  }

  async getSpendingCategories() {
    const breakdown = this.page.locator('[data-testid="spending-breakdown"], .spending-breakdown');
    const text = await breakdown.textContent();
    const categories = [];
    const categoryList = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    categoryList.forEach(cat => {
      if (text.includes(cat)) categories.push(cat);
    });
    return categories;
  }

  async getErrorMessage() {
    await expect(this.errorMessage).toBeVisible();
    return await this.errorMessage.textContent();
  }

  async isReturnButtonVisible() {
    return await this.returnButton.isVisible();
  }

  async clickReturnButton() {
    await this.returnButton.click();
    Logger.info('Clicked Return button');
  }

  async waitForCardListPage() {
    await this.page.waitForSelector('.card-panel', { timeout: 10000 });
  }

  async isOnCardListPage() {
    const count = await this.cardPanels.count();
    return count > 0;
  }

  async getSpendingBreakdownEmptyMessage() {
    const emptyMsg = this.page.locator('.empty-state, [data-testid="empty-spending"]');
    await expect(emptyMsg).toBeVisible();
    return await emptyMsg.textContent();
  }
};
