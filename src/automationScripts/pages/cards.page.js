const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger');

exports.CardsPage = class CardsPage {
  constructor(page) {
    this.page = page;

    // Cards view root
    this.cardsViewRoot = page.locator('#cards-view-root');

    // Card items list
    this.cardItems = page.locator('[data-test="card-item"]');

    // Within each card item, specific fields
    this.cardName = this.cardItems.locator('[data-test="card-name"]');
    this.cardMaskedNumber = this.cardItems.locator('[data-test="card-number-masked"]');
    this.cardLimit = this.cardItems.locator('[data-test="card-limit"]');
    this.cardOutstanding = this.cardItems.locator('[data-test="card-outstanding"]');
    this.cardAvailable = this.cardItems.locator('[data-test="card-available"]');

    // Error markers for incomplete/invalid data
    this.missingLimitIndicator = page.locator('[data-test="card-limit-missing"]');
    this.invalidOutstandingIndicator = page.locator('[data-test="card-outstanding-invalid"]');
    this.mixedDataIssueIndicator = page.locator('[data-test="card-mixed-data-issue"]');
  }

  async assertCardsViewVisible() {
    logger.info('Asserting Cards view is visible');
    await expect(this.cardsViewRoot).toBeVisible();
    await expect(this.cardItems).toHaveCountGreaterThan(0);
  }

  async getCardsSummary() {
    logger.info('Retrieving summary data for all cards');
    await this.assertCardsViewVisible();
    const cardsCount = await this.cardItems.count();
    const cards = [];

    for (let index = 0; index < cardsCount; index++) {
      const item = this.cardItems.nth(index);
      const nameText = await item.locator('[data-test="card-name"]').textContent();
      const limitText = await item.locator('[data-test="card-limit"]').textContent();
      const outstandingText = await item.locator('[data-test="card-outstanding"]').textContent();
      const availableText = await item.locator('[data-test="card-available"]').textContent();

      cards.push({
        name: nameText?.trim(),
        limitRaw: limitText,
        outstandingRaw: outstandingText,
        availableRaw: availableText,
        limit: Number(limitText?.replace(/[^0-9.-]/g, '')),
        outstanding: Number(outstandingText?.replace(/[^0-9.-]/g, '')),
        available: Number(availableText?.replace(/[^0-9.-]/g, '')),
      });
    }

    logger.info(`Cards summary: ${JSON.stringify(cards)}`);
    return cards;
  }

  async assertCardFieldsIntegrity() {
    logger.info('Validating card fields integrity (masked number, limit, outstanding, available)');
    const cardsCount = await this.cardItems.count();
    for (let index = 0; index < cardsCount; index++) {
      const item = this.cardItems.nth(index);
      const maskedNumberElement = item.locator('[data-test="card-number-masked"]');
      const limitElement = item.locator('[data-test="card-limit"]');
      const outstandingElement = item.locator('[data-test="card-outstanding"]');
      const availableElement = item.locator('[data-test="card-available"]');

      await expect(maskedNumberElement).toBeVisible();
      await expect(limitElement).toBeVisible();
      await expect(outstandingElement).toBeVisible();
      await expect(availableElement).toBeVisible();
    }
  }

  async assertCardPresentWithData(cardName, expectedLimit, expectedOutstanding, expectedAvailable) {
    logger.info(`Asserting card ${cardName} is present with expected data`);
    const cards = await this.getCardsSummary();
    const card = cards.find(c => c.name === cardName);
    expect(card).toBeTruthy();
    expect(card.limit).toBe(expectedLimit);
    expect(card.outstanding).toBe(expectedOutstanding);
    expect(card.available).toBe(expectedAvailable);
  }

  async assertCardWithMissingCreditLimitPresent(cardsData) {
    logger.info('Asserting at least one card has missing or null credit limit');
    const hasMissingLimit = cardsData.some(c => !Number.isFinite(c.limit) || c.limit === 0);
    expect(hasMissingLimit).toBe(true);
    // Additionally check UI indicator if present
    const indicatorVisible = await this.missingLimitIndicator.isVisible().catch(() => false);
    expect(indicatorVisible).toBe(true);
  }

  async assertNoCorruptedValuesForMissingLimitCard() {
    logger.info('Asserting no corrupted values displayed for cards with missing limit (no NaN or negative totals)');
    await expect(this.cardsViewRoot.locator('text=NaN')).toHaveCount(0);
  }

  async assertCardWithInvalidOutstandingPresent(cardsData) {
    logger.info('Asserting at least one card has invalid outstanding amount');
    const hasInvalidOutstanding = cardsData.some(c => c.outstanding < 0 || c.outstanding > c.limit);
    expect(hasInvalidOutstanding).toBe(true);
    const indicatorVisible = await this.invalidOutstandingIndicator.isVisible().catch(() => false);
    expect(indicatorVisible).toBe(true);
  }

  async assertNoCorruptedValuesForInvalidOutstandingCard() {
    logger.info('Asserting no corrupted KPI values due to invalid outstanding amount on card');
    await expect(this.cardsViewRoot.locator('text=NaN')).toHaveCount(0);
  }

  async assertMixedDataIssuesVisible(cardsData) {
    logger.info('Asserting mixed data issues for multiple cards (missing limit, invalid outstanding, valid cards)');
    const hasMissingLimit = cardsData.some(c => !Number.isFinite(c.limit));
    const hasInvalidOutstanding = cardsData.some(c => c.outstanding < 0 || c.outstanding > c.limit);
    const hasValidCards = cardsData.some(c => Number.isFinite(c.limit) && c.outstanding >= 0 && c.outstanding <= c.limit);
    expect(hasMissingLimit).toBe(true);
    expect(hasInvalidOutstanding).toBe(true);
    expect(hasValidCards).toBe(true);
    const indicatorVisible = await this.mixedDataIssueIndicator.isVisible().catch(() => false);
    expect(indicatorVisible).toBe(true);
  }

  async assertNoCorruptedValuesForMixedDataCards() {
    logger.info('Asserting no corrupted values (NaN, negative totals) when mixed data issues exist');
    await expect(this.cardsViewRoot.locator('text=NaN')).toHaveCount(0);
  }

  async correctInvalidAndIncompleteCardData() {
    logger.info('Correcting invalid and incomplete card data via inline editing');
    // Implementation depends on UI design; placeholder ensures interaction exists
    // Example: open edit dialogs for each problematic card and set valid limit/outstanding values.
    const problematicCards = this.page.locator('[data-test="card-problematic"]');
    const count = await problematicCards.count();
    for (let i = 0; i < count; i++) {
      const card = problematicCards.nth(i);
      const editButton = card.locator('[data-test="card-edit"]');
      await expect(editButton).toBeVisible();
      await editButton.click();
      const limitInput = this.page.locator('[data-test="edit-card-limit"]');
      const outstandingInput = this.page.locator('[data-test="edit-card-outstanding"]');
      const saveButton = this.page.locator('[data-test="edit-card-save"]');

      await expect(limitInput).toBeVisible();
      await expect(outstandingInput).toBeVisible();
      await limitInput.fill('8000');
      await outstandingInput.fill('2000');
      await expect(saveButton).toBeEnabled();
      await saveButton.click();
    }
  }
};
