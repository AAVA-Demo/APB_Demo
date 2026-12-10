const { test, expect, devices } = require('@playwright/test');
const { LoginPage } = require('./pages/login.page');
const { DashboardPage } = require('./pages/dashboard.page');

/**
 * Test Suite: Responsive Multi-Card Portfolio View
 * Test Cases: QE-10952 TS-001 TC-001, QE-10952 TS-002 TC-001, QE-10952 TS-003 TC-001
 * Feature: Responsive layout across mobile, tablet, and desktop devices
 */

test.describe('Responsive Multi-Card Portfolio View', () => {
  let loginPage;
  let dashboardPage;

  /**
   * Test Case ID: QE-10952 TS-001 TC-001
   * Description: Verify mobile responsive layout (375px width)
   * Test Data: Device: iPhone 12, Username: testuser_mobile
   * Expected: Single-column stacked layout without horizontal scrolling
   */
  test('TC-001: Verify responsive layout on mobile device displays all card information in single-column stacked format', async ({ browser }) => {
    // Step 1-2: Launch with mobile viewport
    const context = await browser.newContext({
      ...devices['iPhone 12'],
      viewport: { width: 375, height: 812 }
    });
    const page = await context.newPage();
    
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    // Step 3: Login
    await loginPage.navigate();
    await loginPage.login('testuser_mobile', 'Pass@123');

    // Step 4: Verify single-column stacked layout
    const layoutColumns = await dashboardPage.getCardLayoutColumns();
    expect(layoutColumns).toBe(1);

    // Step 5-10: Verify all card details are visible and readable
    const cards = await dashboardPage.getAllCards();
    for (const card of cards) {
      await expect(card.cardName).toBeVisible();
      const cardNameText = await card.cardName.textContent();
      expect(cardNameText).not.toBe('');

      await expect(card.cardNumber).toBeVisible();
      const cardNumberText = await card.cardNumber.textContent();
      expect(cardNumberText).toContain('****');

      await expect(card.creditLimit).toBeVisible();
      await expect(card.availableCredit).toBeVisible();
      await expect(card.outstandingBalance).toBeVisible();
      await expect(card.dueDate).toBeVisible();
    }

    // Step 11: Verify no horizontal scrolling required
    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalScroll).toBe(false);

    // Step 12: Verify all cards accessible via vertical scroll
    const totalCards = await dashboardPage.getCardCount();
    expect(totalCards).toBe(3);

    await context.close();
  });

  /**
   * Test Case ID: QE-10952 TS-002 TC-001
   * Description: Verify tablet responsive layout (768px width)
   * Test Data: Device: iPad, Username: testuser_5cards
   * Expected: 2-column grid with pagination/scrolling, no overflow
   */
  test('TC-002: Verify tablet layout implements pagination or scrolling to prevent layout overflow with five cards', async ({ browser }) => {
    // Step 1-2: Launch with tablet viewport
    const context = await browser.newContext({
      ...devices['iPad'],
      viewport: { width: 768, height: 1024 }
    });
    const page = await context.newPage();
    
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    // Step 3: Login with user having 5 cards
    await loginPage.navigate();
    await loginPage.login('testuser_5cards', 'Pass@123');

    // Step 4: Verify 2-column grid layout
    const layoutColumns = await dashboardPage.getCardLayoutColumns();
    expect(layoutColumns).toBe(2);

    // Step 5: Verify all 5 cards are accessible
    const totalCards = await dashboardPage.getCardCount();
    expect(totalCards).toBe(5);

    // Step 6: Verify no card information is cut off
    const cards = await dashboardPage.getAllCards();
    for (const card of cards) {
      const cardBox = await card.element.boundingBox();
      expect(cardBox.width).toBeGreaterThan(0);
      expect(cardBox.height).toBeGreaterThan(0);
    }

    // Step 7-8: Check for pagination or scrolling implementation
    const hasPagination = await dashboardPage.isPaginationVisible();
    const hasVerticalScroll = await page.evaluate(() => {
      return document.documentElement.scrollHeight > document.documentElement.clientHeight;
    });
    expect(hasPagination || hasVerticalScroll).toBe(true);

    // Step 9: Verify no horizontal scrolling
    const hasHorizontalScroll = await page.evaluate(() => {
      return document.documentElement.scrollWidth > document.documentElement.clientWidth;
    });
    expect(hasHorizontalScroll).toBe(false);

    // Step 10: Verify card details remain readable
    const firstCard = cards[0];
    const fontSize = await firstCard.cardName.evaluate(el => 
      window.getComputedStyle(el).fontSize
    );
    expect(parseInt(fontSize)).toBeGreaterThanOrEqual(14);

    await context.close();
  });

  /**
   * Test Case ID: QE-10952 TS-003 TC-001
   * Description: Verify desktop responsive layout (1920px width)
   * Test Data: Browser: Chrome, Username: testuser_desktop
   * Expected: 3-column grid with efficient space utilization
   */
  test('TC-003: Verify desktop layout displays cards in multi-column grid format with efficient space utilization', async ({ browser }) => {
    // Step 1-2: Launch with desktop viewport
    const context = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    const page = await context.newPage();
    
    loginPage = new LoginPage(page);
    dashboardPage = new DashboardPage(page);

    // Step 3: Login
    await loginPage.navigate();
    await loginPage.login('testuser_desktop', 'Pass@123');

    // Step 4: Verify 3-column grid layout
    const layoutColumns = await dashboardPage.getCardLayoutColumns();
    expect(layoutColumns).toBeGreaterThanOrEqual(2);
    expect(layoutColumns).toBeLessThanOrEqual(3);

    // Step 5: Verify all card details are visible
    const cards = await dashboardPage.getAllCards();
    for (const card of cards) {
      await expect(card.cardName).toBeVisible();
      await expect(card.cardNumber).toBeVisible();
      await expect(card.creditLimit).toBeVisible();
      await expect(card.availableCredit).toBeVisible();
      await expect(card.outstandingBalance).toBeVisible();
      await expect(card.dueDate).toBeVisible();
    }

    // Step 6: Verify cards are properly aligned
    const firstCard = cards[0];
    const secondCard = cards[1];
    const firstCardBox = await firstCard.element.boundingBox();
    const secondCardBox = await secondCard.element.boundingBox();
    expect(Math.abs(firstCardBox.y - secondCardBox.y)).toBeLessThan(5); // Same row

    // Step 7: Verify efficient space utilization
    const cardWidth = firstCardBox.width;
    expect(cardWidth).toBeGreaterThanOrEqual(550);
    expect(cardWidth).toBeLessThanOrEqual(650);

    // Step 8: Verify no excessive white space
    const viewportWidth = 1920;
    const totalCardsWidth = cardWidth * layoutColumns;
    const margins = viewportWidth - totalCardsWidth;
    expect(margins).toBeGreaterThan(0);
    expect(margins).toBeLessThan(viewportWidth * 0.3); // Less than 30% margins

    // Step 9: Verify text is readable
    const fontSize = await firstCard.cardName.evaluate(el => 
      window.getComputedStyle(el).fontSize
    );
    const fontSizeNum = parseInt(fontSize);
    expect(fontSizeNum).toBeGreaterThanOrEqual(14);
    expect(fontSizeNum).toBeLessThanOrEqual(18);

    // Step 10: Verify card styling
    const boxShadow = await firstCard.element.evaluate(el => 
      window.getComputedStyle(el).boxShadow
    );
    expect(boxShadow).not.toBe('none');

    await context.close();
  });
});
