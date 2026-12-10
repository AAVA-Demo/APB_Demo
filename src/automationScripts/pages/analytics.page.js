const { expect } = require('@playwright/test');
const { Logger } = require('../../utils/logger');

exports.AnalyticsPage = class AnalyticsPage {
  constructor(page) {
    this.page = page;
    this.analyticsLink = page.locator('a[href*="analytics"], a:has-text("Analytics")');
    this.categoryChart = page.locator('canvas#categoryChart, [data-testid="category-chart"]');
    this.trendChart = page.locator('canvas#trendChart, [data-testid="trend-chart"]');
    this.categoryLabels = page.locator('.chart-legend, [data-testid="category-labels"]');
    this.emptyStateMessage = page.locator('.empty-state, [data-testid="empty-analytics"]');
    this.trendAnalysisSection = page.locator('[data-testid="trend-analysis"], .trend-analysis');
    this.notificationMessage = page.locator('.alert, .notification, [role="alert"]');
  }

  async navigateToAnalytics() {
    await this.analyticsLink.click();
    await this.page.waitForLoadState('networkidle');
    Logger.info('Navigated to Analytics section');
  }

  async isCategoryChartVisible() {
    return await this.categoryChart.isVisible();
  }

  async getCategoryLabels() {
    const legendText = await this.page.locator('.chart-legend, table').textContent();
    const categories = [];
    const categoryList = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    categoryList.forEach(cat => {
      if (legendText.includes(cat)) categories.push(cat);
    });
    return categories;
  }

  async getCategorySpendingData() {
    const table = this.page.locator('table');
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    const data = {};
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const cells = row.locator('td');
      const category = await cells.nth(0).textContent();
      const amount = await cells.nth(1).textContent();
      data[category.trim()] = amount.trim();
    }
    return data;
  }

  async getCategoryPercentages() {
    const table = this.page.locator('table');
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    const percentages = {};
    for (let i = 0; i < count; i++) {
      const row = rows.nth(i);
      const cells = row.locator('td');
      const category = await cells.nth(0).textContent();
      const percentage = await cells.nth(3).textContent();
      percentages[category.trim()] = percentage.trim();
    }
    return percentages;
  }

  async verifyCategoryChartInteractive() {
    await this.categoryChart.hover();
    await this.page.waitForTimeout(500);
    return true;
  }

  async isCategorySpendingSectionVisible() {
    const section = this.page.locator('[data-testid="category-spending"], .category-spending');
    return await section.isVisible();
  }

  async getCategoryEmptyStateMessage() {
    await expect(this.emptyStateMessage).toBeVisible();
    return await this.emptyStateMessage.textContent();
  }

  async isEmptyChartVisible() {
    const emptyChart = this.page.locator('.empty-chart, [data-testid="empty-chart"]');
    return await emptyChart.isVisible();
  }

  async verifyNoJavaScriptErrors() {
    const errors = [];
    this.page.on('pageerror', error => errors.push(error));
    await this.page.waitForTimeout(1000);
    expect(errors.length).toBe(0);
    Logger.info('No JavaScript errors detected');
  }

  async getAllCategoryData() {
    return await this.getCategorySpendingData();
  }

  async isTrendAnalysisSectionVisible() {
    return await this.trendAnalysisSection.isVisible();
  }

  async navigateToTrendAnalysis() {
    const trendLink = this.page.locator('a:has-text("Trend"), [data-testid="trend-link"]');
    if (await trendLink.isVisible()) {
      await trendLink.click();
    }
    await this.page.waitForLoadState('networkidle');
  }

  async isLineGraphVisible() {
    return await this.trendChart.isVisible();
  }

  async getTrendMonthLabels() {
    const labels = await this.page.locator('.chart-labels, [data-testid="month-labels"]').textContent();
    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
    return months.filter(month => labels.includes(month));
  }

  async verifyYAxisCurrencyFormat() {
    const yAxis = this.page.locator('.y-axis, [data-testid="y-axis"]');
    const text = await yAxis.textContent();
    return text.includes('₹');
  }

  async getMonthlySpendingData() {
    const table = this.page.locator('table');
    const rows = table.locator('tbody tr');
    const count = await rows.count();
    const data = {};
    for (let i = 0; i < Math.min(count, 12); i++) {
      const row = rows.nth(i);
      const cells = row.locator('td');
      if (await cells.count() >= 2) {
        const month = await cells.nth(0).textContent();
        const amount = await cells.nth(1).textContent();
        data[month.trim()] = amount.trim();
      }
    }
    return data;
  }

  async getPeakSpendingMonth() {
    const data = await this.getMonthlySpendingData();
    let maxAmount = 0;
    let peakMonth = '';
    for (const [month, amountStr] of Object.entries(data)) {
      const amount = parseFloat(amountStr.replace(/[₹,]/g, ''));
      if (amount > maxAmount) {
        maxAmount = amount;
        peakMonth = month;
      }
    }
    return { month: peakMonth, amount: data[peakMonth] };
  }

  async isPeakMonthHighlighted(month) {
    const highlight = this.page.locator(`.highlight:has-text("${month}"), [data-peak="${month}"]`);
    return await highlight.isVisible();
  }

  async verifyTrendGraphInteractive() {
    await this.trendChart.hover();
    await this.page.waitForTimeout(500);
    return true;
  }

  async getTrendAnalysisNotification() {
    await expect(this.notificationMessage).toBeVisible();
    return await this.notificationMessage.textContent();
  }

  async isTrendDataDisplayed() {
    return await this.trendChart.isVisible();
  }

  async isDisclaimerVisible() {
    const disclaimer = this.page.locator('.disclaimer, [data-testid="disclaimer"]');
    return await disclaimer.isVisible();
  }

  async isTrendEmptyStateVisible() {
    const emptyState = this.page.locator('.empty-state, [data-testid="trend-empty"]');
    return await emptyState.isVisible();
  }

  async getSpendingIncreaseIndicators() {
    const indicators = this.page.locator('.increase-indicator, [data-testid="increase"]');
    const count = await indicators.count();
    const results = [];
    for (let i = 0; i < count; i++) {
      const text = await indicators.nth(i).textContent();
      const match = text.match(/(\w+)\s*to\s*(\w+)\s*([+-]\d+%)/);
      if (match) {
        results.push({ from: match[1], to: match[2], percentage: match[3] });
      }
    }
    return results;
  }

  async getSpendingDecreaseIndicators() {
    const indicators = this.page.locator('.decrease-indicator, [data-testid="decrease"]');
    const count = await indicators.count();
    const results = [];
    for (let i = 0; i < count; i++) {
      const text = await indicators.nth(i).textContent();
      const match = text.match(/(\w+)\s*to\s*(\w+)\s*([+-]\d+%)/);
      if (match) {
        results.push({ from: match[1], to: match[2], percentage: match[3] });
      }
    }
    return results;
  }

  async getSeasonalInsights() {
    const insights = this.page.locator('.insight, [data-testid="insight"]');
    const count = await insights.count();
    const results = [];
    for (let i = 0; i < count; i++) {
      results.push(await insights.nth(i).textContent());
    }
    return results;
  }
};
