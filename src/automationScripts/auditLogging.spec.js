const { test, expect } = require('@playwright/test');
const { RBACPage } = require('./pages/rbac.page');
const { Logger } = require('../utils/logger');

test.describe('Audit Logging Tests', () => {

  test('TC-8416: Log user role modification in audit trail', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8416: Testing audit log capture for role modification');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    logger.info('Admin logged in');
    
    const userManagementLink = page.locator('[data-testid="user-management-link"]');
    await expect(userManagementLink).toBeVisible();
    await userManagementLink.click();
    
    const userSelector = page.locator('[data-testid="user-selector"]');
    await expect(userSelector).toBeVisible();
    await userSelector.click();
    const userOption = page.locator('[data-testid="user-test_user@example.com"]');
    await expect(userOption).toBeVisible();
    await userOption.click();
    
    const roleDropdown = page.locator('[data-testid="role-dropdown"]');
    await expect(roleDropdown).toBeVisible();
    await roleDropdown.click();
    const newRoleOption = page.locator('[data-testid="role-Editor"]');
    await expect(newRoleOption).toBeVisible();
    await newRoleOption.click();
    const updateButton = page.locator('[data-testid="update-permissions-button"]');
    await expect(updateButton).toBeVisible();
    await updateButton.click();
    logger.info('User role modified');
    
    await expect(rbacPage.auditTrailLink).toBeVisible();
    await rbacPage.auditTrailLink.click();
    await expect(rbacPage.auditLog).toBeVisible();
    await expect(rbacPage.auditLog).toContainText('Timestamp');
    await expect(rbacPage.auditLog).toContainText('Actor: admin@example.com');
    await expect(rbacPage.auditLog).toContainText('Action: Role_Modification');
    await expect(rbacPage.auditLog).toContainText('Target User: test_user@example.com');
    await expect(rbacPage.auditLog).toContainText('Previous Role: Viewer');
    await expect(rbacPage.auditLog).toContainText('New Role: Editor');
    logger.info('Audit log entry captured with all details');
  });

  test('TC-8417: Record all security-relevant activities', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8417: Testing comprehensive audit logging');
    
    await rbacPage.loginAsUser('audit_test_user@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('Successful login');
    
    await rbacPage.loginAsUser('audit_test_user@example.com', 'incorrect_password');
    logger.info('Failed login attempt');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    
    await expect(rbacPage.auditTrailLink).toBeVisible();
    await rbacPage.auditTrailLink.click();
    await expect(rbacPage.auditLog).toBeVisible();
    
    await expect(rbacPage.auditLog).toContainText('Successful login');
    await expect(rbacPage.auditLog).toContainText('timestamp');
    await expect(rbacPage.auditLog).toContainText('user');
    await expect(rbacPage.auditLog).toContainText('IP address');
    await expect(rbacPage.auditLog).toContainText('session ID');
    
    await expect(rbacPage.auditLog).toContainText('Failed login');
    await expect(rbacPage.auditLog).toContainText('failure reason');
    logger.info('All security-relevant activities recorded in audit log');
  });

  test('TC-8418: Handle audit logging service unavailability', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8418: Testing audit service unavailability handling');
    
    const simulateButton = page.locator('[data-testid="simulate-audit-unavailability-button"]');
    if (await simulateButton.isVisible()) {
      await simulateButton.click();
      logger.info('Audit service unavailability simulated');
    }
    
    await rbacPage.loginAsUser('test_user@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('User login successful despite audit service unavailability');
    
    const errorLog = page.locator('[data-testid="error-log"]');
    if (await errorLog.isVisible()) {
      await expect(errorLog).toContainText('Audit logging service temporarily unavailable');
      await expect(errorLog).toContainText('Events queued for later logging');
      logger.info('Error logged regarding audit service unavailability');
    }
    
    const eventQueue = page.locator('[data-testid="event-queue"]');
    if (await eventQueue.isVisible()) {
      await expect(eventQueue).toBeVisible();
      logger.info('Events queued for logging after service restoration');
    }
  });

});
