const { expect } = require('@playwright/test');
const { logger } = require('../../utils/logger');

exports.DashboardPage = class DashboardPage {
  constructor(page) {
    this.page = page;

    // Root dashboard locator
    this.dashboardRoot = page.locator('#dashboard-root');

    // Navigation/menu locators
    this.menuDashboard = page.locator('nav >> text=Dashboard');
    this.menuOverview = page.locator('nav >> text=Overview');
    this.menuCards = page.locator('nav >> text=Cards');
    this.menuTransactions = page.locator('nav >> text=Transactions');
    this.menuSettings = page.locator('nav >> text=Settings');
    this.menuProfile = page.locator('nav >> text=Profile');
    this.subMenuManageCards = page.locator('nav >> text=Manage Cards');

    // KPI tiles
    this.kpiSection = page.locator('#kpi-section');
    this.kpiMonthlySpendTile = page.locator('[data-test="kpi-monthly-spend"]');
    this.kpiTotalCreditLimitTile = page.locator('[data-test="kpi-total-credit-limit"]');
    this.kpiOutstandingAmountTile = page.locator('[data-test="kpi-outstanding-amount"]');
    this.kpiAvailableCreditTile = page.locator('[data-test="kpi-available-credit"]');

    this.kpiMonthlySpendValue = this.kpiMonthlySpendTile.locator('.kpi-value');
    this.kpiTotalCreditLimitValue = this.kpiTotalCreditLimitTile.locator('.kpi-value');
    this.kpiOutstandingAmountValue = this.kpiOutstandingAmountTile.locator('.kpi-value');
    this.kpiAvailableCreditValue = this.kpiAvailableCreditTile.locator('.kpi-value');

    // Error/warning banners or indicators
    this.incompleteDataWarningBanner = page.locator('[data-test="warning-incomplete-limit"]');
    this.invalidOutstandingWarningBanner = page.locator('[data-test="warning-invalid-outstanding"]');
    this.mixedDataIssueWarningBanner = page.locator('[data-test="warning-mixed-data-issues"]');

    // Refresh controls
    this.refreshButton = page.locator('[data-test="dashboard-refresh"]');
  }

  async assertDashboardLoaded() {
    logger.info('Asserting dashboard root is visible');
    await expect(this.dashboardRoot).toBeVisible();
  }

  async navigateToOverviewKpiSection() {
    logger.info('Navigating to Dashboard > Overview KPI section');
    await expect(this.menuDashboard).toBeVisible();
    await this.menuDashboard.click();
    await expect(this.menuOverview).toBeVisible();
    await this.menuOverview.click();
  }

  async assertKpiSectionVisible() {
    logger.info('Asserting KPI section and all KPI tiles are visible');
    await expect(this.kpiSection).toBeVisible();
    await expect(this.kpiMonthlySpendTile).toBeVisible();
    await expect(this.kpiTotalCreditLimitTile).toBeVisible();
    await expect(this.kpiOutstandingAmountTile).toBeVisible();
    await expect(this.kpiAvailableCreditTile).toBeVisible();
  }

  async getDisplayedKpis() {
    logger.info('Retrieving displayed KPI numeric values from dashboard');
    await this.assertKpiSectionVisible();

    const monthlySpendText = await this.kpiMonthlySpendValue.textContent();
    const totalCreditLimitText = await this.kpiTotalCreditLimitValue.textContent();
    const outstandingAmountText = await this.kpiOutstandingAmountValue.textContent();
    const availableCreditText = await this.kpiAvailableCreditValue.textContent();

    const monthlySpend = Number(monthlySpendText?.replace(/[^0-9.-]/g, ''));
    const totalCreditLimit = Number(totalCreditLimitText?.replace(/[^0-9.-]/g, ''));
    const outstandingAmount = Number(outstandingAmountText?.replace(/[^0-9.-]/g, ''));
    const availableCredit = Number(availableCreditText?.replace(/[^0-9.-]/g, ''));

    logger.info(`KPI values - Monthly Spend: ${monthlySpend}, Total Limit: ${totalCreditLimit}, Outstanding: ${outstandingAmount}, Available: ${availableCredit}`);

    return {
      monthlySpend,
      totalCreditLimit,
      outstandingAmount,
      availableCredit,
    };
  }

  async navigateToCardsView() {
    logger.info('Navigating to Cards view');
    await expect(this.menuCards).toBeVisible();
    await this.menuCards.click();
  }

  async navigateToTransactionsView() {
    logger.info('Navigating to Transactions view');
    await expect(this.menuTransactions).toBeVisible();
    await this.menuTransactions.click();
  }

  async navigateToCardsManagement() {
    logger.info('Navigating to Cards management view');
    // Cards management may be under Settings or Profile
    const settingsVisible = await this.menuSettings.isVisible().catch(() => false);
    if (settingsVisible) {
      await this.menuSettings.click();
    } else {
      await expect(this.menuProfile).toBeVisible();
      await this.menuProfile.click();
    }
    await expect(this.subMenuManageCards).toBeVisible();
    await this.subMenuManageCards.click();
  }

  async refreshDashboard() {
    logger.info('Refreshing dashboard KPI view');
    // Prefer in-app refresh control if available
    const refreshVisible = await this.refreshButton.isVisible().catch(() => false);
    if (refreshVisible) {
      await expect(this.refreshButton).toBeEnabled();
      await this.refreshButton.click();
    } else {
      // Fallback to browser reload when in-app refresh is not available
      await this.page.reload();
    }
    await this.assertDashboardLoaded();
    await this.assertKpiSectionVisible();
  }

  async assertKpiTilesNumericWithoutError() {
    logger.info('Validating KPI tiles show numeric values without errors');
    await this.assertKpiSectionVisible();

    const kpis = await this.getDisplayedKpis();
    expect(Number.isFinite(kpis.monthlySpend)).toBe(true);
    expect(Number.isFinite(kpis.totalCreditLimit)).toBe(true);
    expect(Number.isFinite(kpis.outstandingAmount)).toBe(true);
    expect(Number.isFinite(kpis.availableCredit)).toBe(true);

    await expect(this.kpiSection.locator('text=NaN')).toHaveCount(0);
    await expect(this.kpiSection.locator('text=Error')).toHaveCount(0);
  }

  async assertIncompleteCardDataWarningVisible() {
    logger.info('Asserting incomplete card data warning banner is visible');
    await expect(this.incompleteDataWarningBanner).toBeVisible();
  }

  async assertInvalidOutstandingWarningVisible() {
    logger.info('Asserting invalid outstanding amount warning banner is visible');
    await expect(this.invalidOutstandingWarningBanner).toBeVisible();
  }

  async assertMixedDataIssueWarningsVisible() {
    logger.info('Asserting mixed data issues warning banner is visible');
    await expect(this.mixedDataIssueWarningBanner).toBeVisible();
  }

  async assertKpisAreConsistent(currentKpis) {
    logger.info('Asserting KPIs are consistent (no negative or corrupted values)');
    expect(currentKpis.totalCreditLimit).toBeGreaterThanOrEqual(0);
    expect(currentKpis.outstandingAmount).toBeGreaterThanOrEqual(0);
    expect(currentKpis.availableCredit).toBeGreaterThanOrEqual(0);
  }
};
