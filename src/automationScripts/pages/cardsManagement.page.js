const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger');

exports.CardsManagementPage = class CardsManagementPage {
  constructor(page) {
    this.page = page;

    // Cards management view root
    this.cardsManagementRoot = page.locator('#cards-management-root');

    // New card form and controls
    this.addCardButton = page.locator('[data-test="add-card-button"]');
    this.cardNameInput = page.locator('[data-test="add-card-name"]');
    this.cardLimitInput = page.locator('[data-test="add-card-limit"]');
    this.cardOutstandingInput = page.locator('[data-test="add-card-outstanding"]');
    this.cardAvailableInput = page.locator('[data-test="add-card-available"]');
    this.saveCardButton = page.locator('[data-test="add-card-save"]');

    // Cards list within management view
    this.cardItems = page.locator('[data-test="managed-card-item"]');
  }

  async assertCardsManagementVisible() {
    logger.info('Asserting Cards management view is visible');
    await expect(this.cardsManagementRoot).toBeVisible();
    await expect(this.addCardButton).toBeVisible();
  }

  async addNewCard(card) {
    logger.info(`Adding new card: ${card.name}`);
    await this.assertCardsManagementVisible();
    await expect(this.addCardButton).toBeEnabled();
    await this.addCardButton.click();

    await expect(this.cardNameInput).toBeVisible();
    await expect(this.cardLimitInput).toBeVisible();
    await expect(this.cardOutstandingInput).toBeVisible();
    await expect(this.cardAvailableInput).toBeVisible();

    await this.cardNameInput.fill(card.name);
    await this.cardLimitInput.fill(String(card.limit));
    await this.cardOutstandingInput.fill(String(card.outstanding));
    await this.cardAvailableInput.fill(String(card.available));

    await expect(this.saveCardButton).toBeEnabled();
    await this.saveCardButton.click();
  }

  async assertNewCardAppearsInList(cardName) {
    logger.info(`Asserting new card ${cardName} appears in cards management list`);
    await expect(this.cardItems).toHaveCountGreaterThan(0);
    const count = await this.cardItems.count();
    let found = false;
    for (let i = 0; i < count; i++) {
      const item = this.cardItems.nth(i);
      const nameText = await item.locator('[data-test="managed-card-name"]').textContent();
      if (nameText?.trim() === cardName) {
        found = true;
        break;
      }
    }
    expect(found).toBe(true);
  }
};
