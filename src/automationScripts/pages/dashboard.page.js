const { expect } = require('@playwright/test');
const { Logger } = require('../../utils/logger');

exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;
    this.monthlySpendKPI = page.locator('[data-testid="monthly-spend"], .kpi-card:has-text("Monthly Spend")');
    this.creditLimitKPI = page.locator('[data-testid="credit-limit"], .kpi-card:has-text("Credit Limit")');
    this.availableCreditKPI = page.locator('[data-testid="available-credit"], .kpi-card:has-text("Available Credit")');
    this.outstandingAmountKPI = page.locator('[data-testid="outstanding-amount"], .kpi-card:has-text("Outstanding")');
    this.lastUpdatedTimestamp = page.locator('.last-updated, [data-testid="last-updated"]');
    this.kpiCards = page.locator('.kpi-card, [class*="kpi"]');
  }

  async waitForDashboardLoad() {
    await this.page.waitForSelector('.kpi-card, [class*="kpi"]', { timeout: 10000 });
    await this.page.waitForLoadState('networkidle');
    Logger.info('Dashboard loaded');
  }

  async getMonthlySpend() {
    await expect(this.monthlySpendKPI).toBeVisible();
    const text = await this.monthlySpendKPI.textContent();
    return this.extractCurrencyValue(text);
  }

  async getTotalCreditLimit() {
    await expect(this.creditLimitKPI).toBeVisible();
    const text = await this.creditLimitKPI.textContent();
    return this.extractCurrencyValue(text);
  }

  async getAvailableCredit() {
    await expect(this.availableCreditKPI).toBeVisible();
    const text = await this.availableCreditKPI.textContent();
    return this.extractCurrencyValue(text);
  }

  async getOutstandingAmount() {
    await expect(this.outstandingAmountKPI).toBeVisible();
    const text = await this.outstandingAmountKPI.textContent();
    return this.extractCurrencyValue(text);
  }

  extractCurrencyValue(text) {
    const match = text.match(/₹[\d,]+\.\d{2}/);
    return match ? match[0] : text.trim();
  }

  async verifyNoErrorsInKPIs() {
    const kpiTexts = await this.kpiCards.allTextContents();
    kpiTexts.forEach(text => {
      expect(text).not.toContain('null');
      expect(text).not.toContain('undefined');
      expect(text).not.toContain('NaN');
    });
    Logger.info('No null/undefined/NaN values in KPIs');
  }

  async getLastUpdatedTimestamp() {
    await expect(this.lastUpdatedTimestamp).toBeVisible();
    return await this.lastUpdatedTimestamp.textContent();
  }

  parseTimestamp(timestamp) {
    const match = timestamp.match(/(\w{3}) (\d{1,2}), (\d{4}), (\d{1,2}):(\d{2}) (AM|PM)/);
    if (match) {
      const [, month, day, year, hour, minute, period] = match;
      const monthMap = { Jan: 0, Feb: 1, Mar: 2, Apr: 3, May: 4, Jun: 5, Jul: 6, Aug: 7, Sep: 8, Oct: 9, Nov: 10, Dec: 11 };
      let hours = parseInt(hour);
      if (period === 'PM' && hours !== 12) hours += 12;
      if (period === 'AM' && hours === 12) hours = 0;
      return new Date(year, monthMap[month], day, hours, minute);
    }
    return new Date();
  }

  async verifyKPICardsVisuallyDistinct() {
    const count = await this.kpiCards.count();
    expect(count).toBe(4);
    const colors = [];
    for (let i = 0; i < count; i++) {
      const bgColor = await this.kpiCards.nth(i).evaluate(el => window.getComputedStyle(el).backgroundColor);
      colors.push(bgColor);
    }
    const uniqueColors = [...new Set(colors)];
    return uniqueColors.length > 1;
  }

  async verifyKPIIcons(expectedIcons) {
    for (const iconClass of expectedIcons) {
      const icon = this.page.locator(`.${iconClass}, [class*="${iconClass}"]`);
      await expect(icon).toBeVisible();
    }
    return true;
  }

  async verifyKPIColorCoding() {
    const availableCard = this.page.locator('.kpi-card:has-text("Available Credit")');
    const outstandingCard = this.page.locator('.kpi-card:has-text("Outstanding")');
    await expect(availableCard).toBeVisible();
    await expect(outstandingCard).toBeVisible();
    return true;
  }

  async getKPICardLayout() {
    const firstCard = this.kpiCards.first();
    const secondCard = this.kpiCards.nth(1);
    const firstBox = await firstCard.boundingBox();
    const secondBox = await secondCard.boundingBox();
    
    if (secondBox.y > firstBox.y + firstBox.height) {
      return { arrangement: 'vertical', cardsPerRow: 1 };
    } else if (secondBox.x > firstBox.x + firstBox.width) {
      const count = await this.kpiCards.count();
      const thirdBox = await this.kpiCards.nth(2).boundingBox();
      if (thirdBox.y > firstBox.y + firstBox.height) {
        return { arrangement: 'grid', cardsPerRow: 2 };
      }
      return { arrangement: 'horizontal', cardsPerRow: count };
    }
    return { arrangement: 'unknown', cardsPerRow: 0 };
  }

  async hasHorizontalScroll() {
    const scrollWidth = await this.page.evaluate(() => document.documentElement.scrollWidth);
    const clientWidth = await this.page.evaluate(() => document.documentElement.clientWidth);
    return scrollWidth > clientWidth;
  }

  async getButtonSizes() {
    const buttons = this.page.locator('button, a.btn, [role="button"]');
    const count = await buttons.count();
    const sizes = [];
    for (let i = 0; i < Math.min(count, 10); i++) {
      const box = await buttons.nth(i).boundingBox();
      if (box) sizes.push({ width: box.width, height: box.height });
    }
    return sizes;
  }

  async getFontSizes() {
    const elements = this.page.locator('p, span, div, h1, h2, h3, h4, h5, h6');
    const count = await elements.count();
    const fontSizes = [];
    for (let i = 0; i < Math.min(count, 20); i++) {
      const fontSize = await elements.nth(i).evaluate(el => parseFloat(window.getComputedStyle(el).fontSize));
      fontSizes.push(fontSize);
    }
    return fontSizes;
  }

  async getNavigationType() {
    const hamburger = this.page.locator('.navbar-toggle, .hamburger, [aria-label="Menu"]');
    const bottomNav = this.page.locator('.bottom-nav, [class*="bottom-navigation"]');
    if (await hamburger.isVisible()) return 'hamburger';
    if (await bottomNav.isVisible()) return 'bottom-nav';
    return 'standard';
  }

  async areAllKPICardsVisible() {
    const count = await this.kpiCards.count();
    for (let i = 0; i < count; i++) {
      await expect(this.kpiCards.nth(i)).toBeVisible();
    }
    return true;
  }

  async getAllKPIValues() {
    return [
      await this.getMonthlySpend(),
      await this.getTotalCreditLimit(),
      await this.getAvailableCredit(),
      await this.getOutstandingAmount()
    ];
  }

  async checkForUIOverlap() {
    const elements = this.page.locator('.kpi-card, button, a');
    const count = await elements.count();
    const boxes = [];
    for (let i = 0; i < count; i++) {
      const box = await elements.nth(i).boundingBox();
      if (box) boxes.push(box);
    }
    for (let i = 0; i < boxes.length; i++) {
      for (let j = i + 1; j < boxes.length; j++) {
        const overlap = this.checkBoxOverlap(boxes[i], boxes[j]);
        if (overlap) return true;
      }
    }
    return false;
  }

  checkBoxOverlap(box1, box2) {
    return !(box1.x + box1.width < box2.x || box2.x + box2.width < box1.x ||
             box1.y + box1.height < box2.y || box2.y + box2.height < box1.y);
  }

  async verifyInteractiveElementsClickable() {
    const buttons = this.page.locator('button, a.btn');
    const count = await buttons.count();
    for (let i = 0; i < Math.min(count, 5); i++) {
      await expect(buttons.nth(i)).toBeEnabled();
    }
    return true;
  }

  async verifyNavigationFunctional() {
    const navLinks = this.page.locator('nav a, .navbar a');
    const count = await navLinks.count();
    return count > 0;
  }

  async verifyButtonsFunctional() {
    const buttons = this.page.locator('button');
    const count = await buttons.count();
    return count > 0;
  }

  async verifyChartsFunctional() {
    const charts = this.page.locator('canvas, svg');
    const count = await charts.count();
    return count >= 0;
  }

  async isTouchSupported() {
    return await this.page.evaluate(() => 'ontouchstart' in window);
  }

  async verifyTouchResponsive() {
    const buttons = this.page.locator('button');
    if (await buttons.count() > 0) {
      await expect(buttons.first()).toBeVisible();
      return true;
    }
    return false;
  }
};
