const { expect } = require('@playwright/test');
const config = require('../../data/config.json');
const logger = require('../../utils/logger');

exports.AnalyticsPage = class AnalyticsPage {
  constructor(page) {
    this.page = page;
    this.pieChart = page.locator('.pie-chart');
    this.lineGraph = page.locator('.line-graph');
    this.categoryItems = page.locator('.category-item');
    this.emptyChart = page.locator('.empty-chart');
    this.emptyMessage = page.locator('.empty-message');
    this.monthlyTrendsTab = page.locator('[data-tab="monthly-trends"]');
    this.limitedDataNotification = page.locator('.limited-data-notification');
  }

  async navigate() {
    await this.page.goto(config.baseUrl + '/analytics');
    await expect(this.page).toHaveURL(/\/analytics/);
    await this.page.waitForLoadState('networkidle');
    logger.info('Navigated to analytics page');
  }

  async navigateToMonthlyTrends() {
    await this.navigate();
    await this.monthlyTrendsTab.click();
    await this.page.waitForLoadState('networkidle');
    logger.info('Navigated to monthly trends tab');
  }

  async getCategoryCount() {
    const count = await this.categoryItems.count();
    logger.info(`Category count: ${count}`);
    return count;
  }

  async getAllCategoryNames() {
    const categories = await this.categoryItems.all();
    const names = [];
    for (const category of categories) {
      const nameElement = category.locator('.category-name');
      const name = await nameElement.textContent();
      names.push(name.trim());
    }
    logger.info(`Category names: ${names}`);
    return names;
  }

  async getCategoryAmounts() {
    const categories = await this.categoryItems.all();
    const amounts = {};
    for (const category of categories) {
      const nameElement = category.locator('.category-name');
      const amountElement = category.locator('.category-amount');
      const name = await nameElement.textContent();
      const amountText = await amountElement.textContent();
      const amount = parseFloat(amountText.replace(/[^0-9.]/g, ''));
      amounts[name.trim()] = amount;
    }
    logger.info(`Category amounts: ${JSON.stringify(amounts)}`);
    return amounts;
  }

  async getCategoryPercentages() {
    const categories = await this.categoryItems.all();
    const percentages = {};
    for (const category of categories) {
      const nameElement = category.locator('.category-name');
      const percentageElement = category.locator('.category-percentage');
      const name = await nameElement.textContent();
      const percentageText = await percentageElement.textContent();
      const percentage = parseFloat(percentageText.replace(/[^0-9.]/g, ''));
      percentages[name.trim()] = percentage;
    }
    logger.info(`Category percentages: ${JSON.stringify(percentages)}`);
    return percentages;
  }

  async getChartSegmentCount() {
    const segments = await this.page.locator('.chart-segment').count();
    logger.info(`Chart segment count: ${segments}`);
    return segments;
  }

  async getEmptyMessageText() {
    await expect(this.emptyMessage).toBeVisible();
    const text = await this.emptyMessage.textContent();
    logger.info(`Empty message: ${text}`);
    return text;
  }

  async hasPlaceholderData() {
    const placeholders = await this.page.locator('[data-placeholder="true"]').count();
    logger.info(`Placeholder data count: ${placeholders}`);
    return placeholders > 0;
  }

  async getCategoryData(categoryName) {
    const category = this.page.locator(`.category-item:has-text("${categoryName}")`);
    await expect(category).toBeVisible();
    
    const amountText = await category.locator('.category-amount').textContent();
    const percentageText = await category.locator('.category-percentage').textContent();
    
    const data = {
      amount: parseFloat(amountText.replace(/[^0-9.]/g, '')),
      percentage: parseFloat(percentageText.replace(/[^0-9.]/g, ''))
    };
    
    logger.info(`${categoryName} data: ${JSON.stringify(data)}`);
    return data;
  }

  async getOtherCategoriesDisplay() {
    const allCategories = ['Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    const otherCategories = [];
    
    for (const categoryName of allCategories) {
      const category = this.page.locator(`.category-item:has-text("${categoryName}")`);
      const isDisplayed = await category.count() > 0;
      
      if (isDisplayed) {
        const amountText = await category.locator('.category-amount').textContent();
        const amount = parseFloat(amountText.replace(/[^0-9.]/g, ''));
        otherCategories.push({ name: categoryName, amount, displayed: true });
      } else {
        otherCategories.push({ name: categoryName, amount: 0, displayed: false });
      }
    }
    
    logger.info(`Other categories: ${JSON.stringify(otherCategories)}`);
    return otherCategories;
  }

  async getDataPointCount() {
    const dataPoints = await this.page.locator('.data-point').count();
    logger.info(`Data point count: ${dataPoints}`);
    return dataPoints;
  }

  async getMonthlyTotals() {
    const dataPoints = await this.page.locator('.data-point').all();
    const totals = [];
    for (const point of dataPoints) {
      const value = await point.getAttribute('data-value');
      totals.push(parseFloat(value));
    }
    logger.info(`Monthly totals: ${totals}`);
    return totals;
  }

  async getTrendIndicators() {
    const indicators = await this.page.locator('.trend-indicator').all();
    const trends = [];
    for (const indicator of indicators) {
      const text = await indicator.textContent();
      trends.push(text.trim());
    }
    logger.info(`Trend indicators: ${trends}`);
    return trends;
  }

  async hoverOverDataPoint(index) {
    const dataPoint = this.page.locator('.data-point').nth(index);
    await dataPoint.hover();
    logger.info(`Hovered over data point ${index}`);
  }

  async getTooltipText() {
    const tooltip = this.page.locator('.tooltip');
    await expect(tooltip).toBeVisible();
    const text = await tooltip.textContent();
    logger.info(`Tooltip text: ${text}`);
    return text.trim();
  }

  async getNotificationText() {
    await expect(this.limitedDataNotification).toBeVisible();
    const text = await this.limitedDataNotification.textContent();
    logger.info(`Notification text: ${text}`);
    return text;
  }

  async hasExtrapolatedData() {
    const extrapolated = await this.page.locator('[data-extrapolated="true"]').count();
    logger.info(`Extrapolated data count: ${extrapolated}`);
    return extrapolated > 0;
  }

  async getXAxisLabels() {
    const labels = await this.page.locator('.x-axis-label').all();
    const labelTexts = [];
    for (const label of labels) {
      const text = await label.textContent();
      labelTexts.push(text.trim());
    }
    logger.info(`X-axis labels: ${labelTexts}`);
    return labelTexts;
  }

  async getSpendingPattern() {
    const dataPoints = await this.page.locator('.data-point').all();
    const pattern = [];
    for (const point of dataPoints) {
      const value = await point.getAttribute('data-value');
      pattern.push(parseFloat(value));
    }
    logger.info(`Spending pattern: ${pattern}`);
    return pattern;
  }

  async getHighlightedHighMonth() {
    const highPoint = this.page.locator('.data-point.highest');
    await expect(highPoint).toBeVisible();
    const month = await highPoint.getAttribute('data-month');
    const amount = await highPoint.getAttribute('data-value');
    logger.info(`Highest month: ${month} - $${amount}`);
    return { month, amount: parseFloat(amount) };
  }

  async getHighlightedLowMonth() {
    const lowPoint = this.page.locator('.data-point.lowest');
    await expect(lowPoint).toBeVisible();
    const month = await lowPoint.getAttribute('data-month');
    const amount = await lowPoint.getAttribute('data-value');
    logger.info(`Lowest month: ${month} - $${amount}`);
    return { month, amount: parseFloat(amount) };
  }

  async getTrendVisualization() {
    const trendLine = this.page.locator('.trend-line');
    const trendClass = await trendLine.getAttribute('class');
    logger.info(`Trend visualization: ${trendClass}`);
    return trendClass;
  }
};