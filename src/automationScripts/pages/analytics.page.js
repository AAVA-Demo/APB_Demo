const { expect } = require('@playwright/test');

/**
 * AnalyticsPage - Page Object for Spending Analytics and Trends
 * Handles category-wise spending charts and monthly trend analysis
 */
exports.AnalyticsPage = class AnalyticsPage {
  constructor(page) {
    this.page = page;
    
    // Locators - Category Spending
    this.categorySpendingSection = page.locator('.category-spending, [data-testid="category-spending"]');
    this.categoryPieChart = page.locator('canvas[id*="category"], .category-chart, [data-testid="category-chart"]');
    this.chartLegend = page.locator('.chart-legend, [data-testid="chart-legend"]');
    this.noDataMessage = page.locator('.no-data-message, .empty-state, [data-testid="no-data"]');
    
    // Locators - Monthly Trends
    this.trendAnalysisSection = page.locator('.trend-analysis, [data-testid="trend-analysis"]');
    this.trendLineChart = page.locator('canvas[id*="trend"], .trend-chart, [data-testid="trend-chart"]');
    this.trendChartTitle = page.locator('h3:has-text("Monthly Spend Trends"), [data-testid="trend-title"]');
    this.insufficientDataMessage = page.locator('.insufficient-data, [data-testid="insufficient-data"]');
    
    // Locators - Tooltips
    this.tooltip = page.locator('.tooltip, [role="tooltip"], [data-testid="chart-tooltip"]');
  }

  /**
   * Navigate to analytics page
   */
  async navigate() {
    await this.page.goto('/analytics');
    await this.page.waitForLoadState('networkidle');
  }

  /**
   * Get category chart labels
   * @returns {Promise<Array<string>>} Array of category names
   */
  async getCategoryChartLabels() {
    await expect(this.categoryPieChart).toBeVisible();
    
    // Extract labels from Chart.js canvas
    return await this.page.evaluate(() => {
      const canvas = document.querySelector('canvas[id*="category"]');
      if (!canvas) return [];
      
      const chart = Chart.getChart(canvas);
      if (!chart) return [];
      
      return chart.data.labels || [];
    });
  }

  /**
   * Get category spending data
   * @returns {Promise<Object>} Object with category names as keys and amounts as values
   */
  async getCategorySpendingData() {
    await expect(this.categoryPieChart).toBeVisible();
    
    return await this.page.evaluate(() => {
      const canvas = document.querySelector('canvas[id*="category"]');
      if (!canvas) return {};
      
      const chart = Chart.getChart(canvas);
      if (!chart) return {};
      
      const labels = chart.data.labels || [];
      const data = chart.data.datasets[0]?.data || [];
      
      const result = {};
      labels.forEach((label, index) => {
        result[label] = data[index];
      });
      
      return result;
    });
  }

  /**
   * Hover over category segment
   * @param {string} categoryName - Category name
   */
  async hoverOverCategorySegment(categoryName) {
    await expect(this.categoryPieChart).toBeVisible();
    
    // Trigger hover on canvas at segment position
    await this.page.evaluate((category) => {
      const canvas = document.querySelector('canvas[id*="category"]');
      if (!canvas) return;
      
      const chart = Chart.getChart(canvas);
      if (!chart) return;
      
      const categoryIndex = chart.data.labels.indexOf(category);
      if (categoryIndex === -1) return;
      
      // Trigger hover event
      const meta = chart.getDatasetMeta(0);
      const element = meta.data[categoryIndex];
      
      const event = new MouseEvent('mousemove', {
        clientX: element.x,
        clientY: element.y
      });
      canvas.dispatchEvent(event);
    }, categoryName);
    
    await this.page.waitForTimeout(500); // Wait for tooltip to appear
  }

  /**
   * Get tooltip text
   * @returns {Promise<string>} Tooltip text
   */
  async getTooltipText() {
    await expect(this.tooltip).toBeVisible({ timeout: 3000 });
    return await this.tooltip.textContent();
  }

  /**
   * Get legend items
   * @returns {Promise<Array<string>>} Array of legend item texts
   */
  async getLegendItems() {
    await expect(this.chartLegend).toBeVisible();
    const items = this.chartLegend.locator('li, .legend-item');
    const count = await items.count();
    const legendTexts = [];
    
    for (let i = 0; i < count; i++) {
      legendTexts.push(await items.nth(i).textContent());
    }
    
    return legendTexts;
  }

  /**
   * Get no data message
   * @returns {Promise<string>} Message text
   */
  async getNoDataMessage() {
    await expect(this.noDataMessage).toBeVisible();
    return await this.noDataMessage.textContent();
  }

  /**
   * Check if category chart is visible
   * @returns {Promise<boolean>} True if chart is visible
   */
  async isCategoryChartVisible() {
    try {
      await expect(this.categoryPieChart).toBeVisible({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for trend chart to load
   */
  async waitForTrendChartToLoad() {
    await expect(this.trendLineChart).toBeVisible({ timeout: 5000 });
    
    // Wait for Chart.js to render
    await this.page.waitForFunction(() => {
      const canvas = document.querySelector('canvas[id*="trend"]');
      return canvas && Chart.getChart(canvas);
    }, { timeout: 5000 });
  }

  /**
   * Get trend chart month labels
   * @returns {Promise<Array<string>>} Array of month labels
   */
  async getTrendChartMonthLabels() {
    await expect(this.trendLineChart).toBeVisible();
    
    return await this.page.evaluate(() => {
      const canvas = document.querySelector('canvas[id*="trend"]');
      if (!canvas) return [];
      
      const chart = Chart.getChart(canvas);
      if (!chart) return [];
      
      return chart.data.labels || [];
    });
  }

  /**
   * Get monthly spend data
   * @returns {Promise<Object>} Object with month names as keys and amounts as values
   */
  async getMonthlySpendData() {
    await expect(this.trendLineChart).toBeVisible();
    
    return await this.page.evaluate(() => {
      const canvas = document.querySelector('canvas[id*="trend"]');
      if (!canvas) return {};
      
      const chart = Chart.getChart(canvas);
      if (!chart) return {};
      
      const labels = chart.data.labels || [];
      const data = chart.data.datasets[0]?.data || [];
      
      const result = {};
      labels.forEach((label, index) => {
        result[label] = data[index];
      });
      
      return result;
    });
  }

  /**
   * Hover over trend data point
   * @param {number} index - Data point index
   */
  async hoverOverTrendDataPoint(index) {
    await expect(this.trendLineChart).toBeVisible();
    
    await this.page.evaluate((pointIndex) => {
      const canvas = document.querySelector('canvas[id*="trend"]');
      if (!canvas) return;
      
      const chart = Chart.getChart(canvas);
      if (!chart) return;
      
      const meta = chart.getDatasetMeta(0);
      const element = meta.data[pointIndex];
      
      const event = new MouseEvent('mousemove', {
        clientX: element.x,
        clientY: element.y
      });
      canvas.dispatchEvent(event);
    }, index);
    
    await this.page.waitForTimeout(500);
  }

  /**
   * Wait for tooltip to be visible
   */
  async waitForTooltipVisible() {
    await expect(this.tooltip).toBeVisible({ timeout: 3000 });
  }

  /**
   * Get trend tooltip text
   * @returns {Promise<string>} Tooltip text
   */
  async getTrendTooltipText() {
    await expect(this.tooltip).toBeVisible();
    return await this.tooltip.textContent();
  }

  /**
   * Get Y-axis range
   * @returns {Promise<Object>} Object with min and max values
   */
  async getYAxisRange() {
    await expect(this.trendLineChart).toBeVisible();
    
    return await this.page.evaluate(() => {
      const canvas = document.querySelector('canvas[id*="trend"]');
      if (!canvas) return { min: 0, max: 0 };
      
      const chart = Chart.getChart(canvas);
      if (!chart) return { min: 0, max: 0 };
      
      const yScale = chart.scales.y;
      return {
        min: yScale.min,
        max: yScale.max
      };
    });
  }

  /**
   * Get insufficient data message
   * @returns {Promise<string>} Message text
   */
  async getInsufficientDataMessage() {
    await expect(this.insufficientDataMessage).toBeVisible();
    return await this.insufficientDataMessage.textContent();
  }

  /**
   * Check if trend chart is visible
   * @returns {Promise<boolean>} True if chart is visible
   */
  async isTrendChartVisible() {
    try {
      await expect(this.trendLineChart).toBeVisible({ timeout: 3000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Move mouse away from chart
   */
  async moveMouseAway() {
    await this.page.mouse.move(0, 0);
    await this.page.waitForTimeout(500);
  }

  /**
   * Check if tooltip is visible
   * @returns {Promise<boolean>} True if tooltip is visible
   */
  async isTooltipVisible() {
    try {
      await expect(this.tooltip).toBeVisible({ timeout: 1000 });
      return true;
    } catch {
      return false;
    }
  }
};
