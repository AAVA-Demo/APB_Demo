const { expect } = require('@playwright/test');

/**
 * DashboardPage - Page Object for Dashboard KPIs and Card Portfolio
 * Handles KPI display, card list, and responsive layout verification
 */
exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    
    // Locators - KPI Section
    this.kpiSection = page.locator('.kpi-section, .dashboard-kpis, [data-testid="kpi-section"]');
    this.monthlySpendKPI = page.locator('[data-kpi="monthly-spend"], .kpi-card:has-text("Monthly Spend")');
    this.totalCreditLimitKPI = page.locator('[data-kpi="total-credit-limit"], .kpi-card:has-text("Total Credit Limit")');
    this.availableCreditKPI = page.locator('[data-kpi="available-credit"], .kpi-card:has-text("Available Credit")');
    this.outstandingAmountKPI = page.locator('[data-kpi="outstanding-amount"], .kpi-card:has-text("Outstanding Amount")');
    
    // Locators - No Cards Message
    this.noCardsMessage = page.locator('.no-cards-message, .empty-state, [data-testid="no-cards-message"]');
    this.addCardButton = page.locator('button:has-text("Add Credit Card"), a:has-text("Add Card")');
    
    // Locators - Card Portfolio
    this.cardList = page.locator('.card-list, .credit-cards, [data-testid="card-list"]');
    this.cardItems = page.locator('.card-item, .credit-card, [data-testid="card-item"]');
    this.paginationControls = page.locator('.pagination, [data-testid="pagination"]');
  }

  /**
   * Navigate to dashboard page
   */
  async navigate() {
    await this.page.goto('/dashboard');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get KPI value by name
   * @param {string} kpiName - Name of KPI (e.g., 'Monthly Spend')
   * @returns {Promise<string>} KPI value
   */
  async getKPIValue(kpiName) {
    const kpiCard = this.page.locator(`.kpi-card:has-text("${kpiName}"), [data-kpi*="${kpiName.toLowerCase().replace(/\s+/g, '-')}"]`);
    await expect(kpiCard).toBeVisible();
    
    const valueElement = kpiCard.locator('.kpi-value, .value, [data-testid="kpi-value"]');
    await expect(valueElement).toBeVisible();
    
    return await valueElement.textContent();
  }

  /**
   * Get no cards message text
   * @returns {Promise<string>} Message text
   */
  async getNoCardsMessage() {
    await expect(this.noCardsMessage).toBeVisible();
    return await this.noCardsMessage.textContent();
  }

  /**
   * Check if KPI cards are visible
   * @returns {Promise<boolean>} True if KPI cards are visible
   */
  async areKPICardsVisible() {
    try {
      await expect(this.monthlySpendKPI).toBeVisible({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Get all credit cards
   * @returns {Promise<Array>} Array of card objects
   */
  async getAllCards() {
    await expect(this.cardItems.first()).toBeVisible();
    const count = await this.cardItems.count();
    const cards = [];
    
    for (let i = 0; i < count; i++) {
      const card = this.cardItems.nth(i);
      cards.push({
        element: card,
        cardName: card.locator('.card-name, [data-testid="card-name"]'),
        cardNumber: card.locator('.card-number, [data-testid="card-number"]'),
        creditLimit: card.locator('.credit-limit, [data-testid="credit-limit"]'),
        availableCredit: card.locator('.available-credit, [data-testid="available-credit"]'),
        outstandingBalance: card.locator('.outstanding-balance, [data-testid="outstanding-balance"]'),
        dueDate: card.locator('.due-date, [data-testid="due-date"]')
      });
    }
    
    return cards;
  }

  /**
   * Get card count
   * @returns {Promise<number>} Number of cards
   */
  async getCardCount() {
    return await this.cardItems.count();
  }

  /**
   * Get card layout columns (for responsive testing)
   * @returns {Promise<number>} Number of columns
   */
  async getCardLayoutColumns() {
    const firstCard = this.cardItems.first();
    const secondCard = this.cardItems.nth(1);
    
    const firstBox = await firstCard.boundingBox();
    const secondBox = await secondCard.boundingBox();
    
    // If cards are in same row (Y position similar), it's multi-column
    if (Math.abs(firstBox.y - secondBox.y) < 50) {
      // Count cards in first row
      let columns = 1;
      for (let i = 1; i < await this.cardItems.count(); i++) {
        const cardBox = await this.cardItems.nth(i).boundingBox();
        if (Math.abs(cardBox.y - firstBox.y) < 50) {
          columns++;
        } else {
          break;
        }
      }
      return columns;
    }
    
    return 1; // Single column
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
};
