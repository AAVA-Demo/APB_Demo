const { test, expect } = require('@playwright/test');
const { CardManagementPage } = require('./pages/cardManagement.page');
const { LoginPage } = require('./pages/login.page');
const { Logger } = require('../utils/logger');

test.describe('Card Management - Multiple Credit Cards (QE-10938)', () => {
  let cardManagementPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    cardManagementPage = new CardManagementPage(page);
    await loginPage.navigate();
    Logger.info('Navigated to login page');
  });

  test('QE-10938 TS-001 TC-001 - Verify multiple credit card portfolio displays all card details correctly for 5 linked cards', async ({ page }) => {
    Logger.info('Test Case: QE-10938 TS-001 TC-001');
    
    await loginPage.login('testuser_5cards', 'Pass@123');
    Logger.info('Logged in with testuser_5cards');
    
    await cardManagementPage.navigateToMyCards();
    Logger.info('Navigated to My Cards page');
    
    const cardCount = await cardManagementPage.getCardCount();
    expect(cardCount).toBe(5);
    Logger.info(`Card count verified: ${cardCount}`);
    
    const card1 = await cardManagementPage.getCardDetails(0);
    expect(card1.name).toContain('Visa Platinum');
    expect(card1.lastFourDigits).toBe('**** 1234');
    expect(card1.issuer).toBe('HDFC Bank');
    expect(card1.balance).toBe('₹15,000.00');
    expect(card1.limit).toBe('₹50,000.00');
    expect(card1.utilization).toBe('30%');
    Logger.info('Card 1 details verified');
    
    for (let i = 0; i < 5; i++) {
      const card = await cardManagementPage.getCardDetails(i);
      expect(card.name).toBeTruthy();
      expect(card.lastFourDigits).toMatch(/\*\*\*\* \d{4}/);
      expect(card.issuer).toBeTruthy();
      expect(card.balance).toMatch(/₹[\d,]+\.\d{2}/);
      expect(card.limit).toMatch(/₹[\d,]+\.\d{2}/);
      expect(card.utilization).toMatch(/\d+%/);
      Logger.info(`Card ${i + 1} complete information verified`);
    }
  });

  test('QE-10938 TS-002 TC-001 - Verify empty state message and UI when user has no linked credit cards', async ({ page }) => {
    Logger.info('Test Case: QE-10938 TS-002 TC-001');
    
    await loginPage.login('testuser_nocards', 'Pass@123');
    Logger.info('Logged in with testuser_nocards');
    
    await cardManagementPage.navigateToMyCards();
    
    const emptyMessage = await cardManagementPage.getEmptyStateMessage();
    expect(emptyMessage).toContain('No credit cards found');
    expect(emptyMessage).toContain('Add your first card to get started');
    Logger.info('Empty state message verified');
    
    const addCardButtonVisible = await cardManagementPage.isAddCardButtonVisible();
    expect(addCardButtonVisible).toBe(true);
    Logger.info('Add Card button is visible');
    
    const buttonClickable = await cardManagementPage.isAddCardButtonClickable();
    expect(buttonClickable).toBe(true);
    Logger.info('Add Card button is clickable');
    
    await cardManagementPage.verifyNoUIErrors();
    Logger.info('No UI errors present');
  });

  test('QE-10938 TS-003 TC-001 - Verify system performance with maximum 20 credit cards', async ({ page }) => {
    Logger.info('Test Case: QE-10938 TS-003 TC-001');
    
    await loginPage.login('testuser_20cards', 'Pass@123');
    Logger.info('Logged in with testuser_20cards');
    
    const startTime = Date.now();
    await cardManagementPage.navigateToMyCards();
    await cardManagementPage.waitForAllCardsLoaded();
    const loadTime = Date.now() - startTime;
    Logger.info(`Cards load time: ${loadTime}ms`);
    
    expect(loadTime).toBeLessThan(1000);
    
    const cardCount = await cardManagementPage.getCardCount();
    expect(cardCount).toBe(20);
    Logger.info('20 cards verified');
    
    const isResponsive = await cardManagementPage.verifyScrollResponsiveness();
    expect(isResponsive).toBe(true);
    Logger.info('Interface responsiveness verified');
    
    const searchVisible = await cardManagementPage.isSearchBoxVisible();
    expect(searchVisible).toBe(true);
    Logger.info('Search box visible');
    
    await cardManagementPage.searchCards('Visa');
    const visaCards = await cardManagementPage.getCardCount();
    expect(visaCards).toBeGreaterThan(0);
    expect(visaCards).toBeLessThanOrEqual(20);
    Logger.info(`Visa cards filtered: ${visaCards}`);
    
    await cardManagementPage.clearSearch();
    const allCardsAgain = await cardManagementPage.getCardCount();
    expect(allCardsAgain).toBe(20);
    Logger.info('Search cleared, all 20 cards restored');
    
    await cardManagementPage.selectCard(9);
    await cardManagementPage.waitForCardDetailPage();
    const cardDetailLoaded = await cardManagementPage.isCardDetailPageLoaded();
    expect(cardDetailLoaded).toBe(true);
    Logger.info('Card detail page loaded successfully');
  });
});

test.describe('Card Management - Card-wise Spend Analysis (QE-10941)', () => {
  let cardManagementPage;
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    cardManagementPage = new CardManagementPage(page);
    await loginPage.navigate();
    await loginPage.login('testuser', 'Pass@123');
    Logger.info('Logged in for card-wise analysis tests');
  });

  test('QE-10941 TS-001 TC-001 - Verify detailed metrics display for selected credit card', async ({ page }) => {
    Logger.info('Test Case: QE-10941 TS-001 TC-001');
    
    await cardManagementPage.navigateToMyCards();
    
    const cardCount = await cardManagementPage.getCardCount();
    expect(cardCount).toBe(3);
    Logger.info('3 active cards verified');
    
    await cardManagementPage.selectCardByNumber('**** 1234');
    await cardManagementPage.waitForCardDetailPage();
    Logger.info('Selected Visa **** 1234');
    
    const creditLimit = await cardManagementPage.getCreditLimitOnDetail();
    expect(creditLimit).toBe('₹50,000.00');
    Logger.info('Credit Limit verified');
    
    const availableCredit = await cardManagementPage.getAvailableCreditOnDetail();
    expect(availableCredit).toBe('₹35,000.00');
    Logger.info('Available Credit verified');
    
    const currentBalance = await cardManagementPage.getCurrentBalanceOnDetail();
    expect(currentBalance).toBe('₹15,000.00');
    Logger.info('Current Balance verified');
    
    const utilization = await cardManagementPage.getUtilizationOnDetail();
    expect(utilization).toBe('30%');
    Logger.info('Utilization verified: 30%');
    
    const spendingBreakdownVisible = await cardManagementPage.isSpendingBreakdownVisible();
    expect(spendingBreakdownVisible).toBe(true);
    const categories = await cardManagementPage.getSpendingCategories();
    expect(categories).toContain('Food & Dining');
    expect(categories).toContain('Fuel');
    expect(categories).toContain('Shopping');
    Logger.info('Spending breakdown verified for this card only');
  });

  test('QE-10941 TS-002 TC-001 - Verify error handling for deactivated credit card', async ({ page }) => {
    Logger.info('Test Case: QE-10941 TS-002 TC-001');
    
    await cardManagementPage.navigateToMyCards();
    
    await page.goto('/cards/CC999');
    Logger.info('Attempted to access deactivated card CC999');
    
    const errorMessage = await cardManagementPage.getErrorMessage();
    expect(errorMessage).toContain('Card not found or no longer active');
    Logger.info('Error message verified');
    
    const returnButtonVisible = await cardManagementPage.isReturnButtonVisible();
    expect(returnButtonVisible).toBe(true);
    Logger.info('Return to Card Portfolio button visible');
    
    await cardManagementPage.clickReturnButton();
    await cardManagementPage.waitForCardListPage();
    const onCardList = await cardManagementPage.isOnCardListPage();
    expect(onCardList).toBe(true);
    Logger.info('Returned to active card portfolio');
  });

  test('QE-10941 TS-003 TC-001 - Verify card detail page for zero transactions', async ({ page }) => {
    Logger.info('Test Case: QE-10941 TS-003 TC-001');
    
    await cardManagementPage.navigateToMyCards();
    
    await cardManagementPage.selectCardByNumber('**** 5678');
    await cardManagementPage.waitForCardDetailPage();
    Logger.info('Selected MasterCard **** 5678 with 0 transactions');
    
    const creditLimit = await cardManagementPage.getCreditLimitOnDetail();
    expect(creditLimit).toBe('₹30,000.00');
    
    const availableCredit = await cardManagementPage.getAvailableCreditOnDetail();
    expect(availableCredit).toBe('₹30,000.00');
    
    const currentBalance = await cardManagementPage.getCurrentBalanceOnDetail();
    expect(currentBalance).toBe('₹0.00');
    
    const utilization = await cardManagementPage.getUtilizationOnDetail();
    expect(utilization).toBe('0%');
    
    const emptyMessage = await cardManagementPage.getSpendingBreakdownEmptyMessage();
    expect(emptyMessage).toContain('No transactions recorded for this period');
    Logger.info('Empty state message verified for zero transactions');
  });
});
