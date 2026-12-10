const { test, expect, devices } = require('@playwright/test');
const { DashboardPage } = require('./pages/dashboard.page');
const { LoginPage } = require('./pages/login.page');
const { Logger } = require('../utils/logger');

test.describe('Responsive Design - Multi-Device Dashboard Access (QE-10936)', () => {
  test('QE-10936 TS-001 TC-001 - Verify mobile layout on 375x667 viewport', async ({ browser }) => {
    Logger.info('Test Case: QE-10936 TS-001 TC-001');
    
    const context = await browser.newContext({
      viewport: { width: 375, height: 667 }
    });
    const page = await context.newPage();
    Logger.info('Viewport set to 375x667 (mobile)');
    
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    
    await loginPage.navigate();
    Logger.info('Application loaded on mobile viewport');
    
    await loginPage.login('testuser', 'Pass@123');
    await dashboardPage.waitForDashboardLoad();
    Logger.info('Logged in and dashboard loaded');
    
    const layout = await dashboardPage.getKPICardLayout();
    expect(layout.arrangement).toBe('vertical');
    expect(layout.cardsPerRow).toBe(1);
    Logger.info('KPI cards arranged vertically (1 per row)');
    
    const hasHorizontalScroll = await dashboardPage.hasHorizontalScroll();
    expect(hasHorizontalScroll).toBe(false);
    Logger.info('No horizontal scrolling required');
    
    const buttonSizes = await dashboardPage.getButtonSizes();
    buttonSizes.forEach(size => {
      expect(size.width).toBeGreaterThanOrEqual(44);
      expect(size.height).toBeGreaterThanOrEqual(44);
    });
    Logger.info('All buttons are touch-friendly (min 44x44 pixels)');
    
    const fontSizes = await dashboardPage.getFontSizes();
    fontSizes.forEach(fontSize => {
      expect(fontSize).toBeGreaterThanOrEqual(14);
    });
    Logger.info('All text is readable (min 14px font size)');
    
    const navType = await dashboardPage.getNavigationType();
    expect(['hamburger', 'bottom-nav']).toContain(navType);
    Logger.info(`Mobile navigation verified: ${navType}`);
    
    await context.close();
  });

  test('QE-10936 TS-002 TC-001 - Verify layout on extremely narrow viewport (320px)', async ({ browser }) => {
    Logger.info('Test Case: QE-10936 TS-002 TC-001');
    
    const context = await browser.newContext({
      viewport: { width: 320, height: 568 }
    });
    const page = await context.newPage();
    Logger.info('Viewport set to 320px width');
    
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    
    await loginPage.navigate();
    
    await loginPage.login('testuser', 'Pass@123');
    await dashboardPage.waitForDashboardLoad();
    Logger.info('Dashboard loaded on 320px viewport');
    
    const hasHorizontalScroll = await dashboardPage.hasHorizontalScroll();
    expect(hasHorizontalScroll).toBe(false);
    Logger.info('No horizontal scrolling required');
    
    const kpiCardsVisible = await dashboardPage.areAllKPICardsVisible();
    expect(kpiCardsVisible).toBe(true);
    const layout = await dashboardPage.getKPICardLayout();
    expect(layout.arrangement).toBe('vertical');
    Logger.info('All 4 KPI cards visible and properly formatted');
    
    const kpiValues = await dashboardPage.getAllKPIValues();
    kpiValues.forEach(value => {
      expect(value).toBeTruthy();
      expect(value).not.toContain('...');
    });
    Logger.info('All critical information accessible and not truncated');
    
    const hasOverlap = await dashboardPage.checkForUIOverlap();
    expect(hasOverlap).toBe(false);
    Logger.info('No UI element overlap detected');
    
    const interactiveElementsClickable = await dashboardPage.verifyInteractiveElementsClickable();
    expect(interactiveElementsClickable).toBe(true);
    Logger.info('All interactive elements remain clickable');
    
    await context.close();
  });

  test('QE-10936 TS-003 TC-001 - Verify responsive layout across desktop, tablet, and mobile', async ({ browser }) => {
    Logger.info('Test Case: QE-10936 TS-003 TC-001');
    
    const desktopContext = await browser.newContext({
      viewport: { width: 1920, height: 1080 }
    });
    const desktopPage = await desktopContext.newPage();
    Logger.info('Desktop viewport set: 1920x1080');
    
    const loginPage = new LoginPage(desktopPage);
    const dashboardPage = new DashboardPage(desktopPage);
    
    await loginPage.navigate();
    await loginPage.login('testuser', 'Pass@123');
    await dashboardPage.waitForDashboardLoad();
    Logger.info('Dashboard loaded in desktop view');
    
    const desktopLayout = await dashboardPage.getKPICardLayout();
    expect(desktopLayout.arrangement).toBe('horizontal');
    expect(desktopLayout.cardsPerRow).toBe(4);
    Logger.info('Desktop layout verified: 4 cards in horizontal row');
    
    await desktopPage.setViewportSize({ width: 768, height: 1024 });
    await desktopPage.waitForTimeout(500);
    Logger.info('Viewport resized to tablet: 768x1024');
    
    const tabletLayout = await dashboardPage.getKPICardLayout();
    expect(tabletLayout.arrangement).toBe('grid');
    expect(tabletLayout.cardsPerRow).toBe(2);
    Logger.info('Tablet layout verified: 2 cards per row (2x2 grid)');
    
    const tabletKPIValues = await dashboardPage.getAllKPIValues();
    expect(tabletKPIValues.length).toBe(4);
    tabletKPIValues.forEach(value => {
      expect(value).toBeTruthy();
    });
    Logger.info('Data integrity maintained after layout change');
    
    await desktopPage.setViewportSize({ width: 375, height: 667 });
    await desktopPage.waitForTimeout(500);
    Logger.info('Viewport resized to mobile: 375x667');
    
    const mobileLayout = await dashboardPage.getKPICardLayout();
    expect(mobileLayout.arrangement).toBe('vertical');
    expect(mobileLayout.cardsPerRow).toBe(1);
    Logger.info('Mobile layout verified: 1 card per row (vertical stack)');
    
    const navFunctional = await dashboardPage.verifyNavigationFunctional();
    expect(navFunctional).toBe(true);
    const buttonsFunctional = await dashboardPage.verifyButtonsFunctional();
    expect(buttonsFunctional).toBe(true);
    const chartsFunctional = await dashboardPage.verifyChartsFunctional();
    expect(chartsFunctional).toBe(true);
    Logger.info('All interactive elements functional at each breakpoint');
    
    const touchSupported = await dashboardPage.isTouchSupported();
    if (touchSupported) {
      const touchResponsive = await dashboardPage.verifyTouchResponsive();
      expect(touchResponsive).toBe(true);
      Logger.info('Touch input verified on mobile viewport');
    }
    
    await desktopContext.close();
  });
});
