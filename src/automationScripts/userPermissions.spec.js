const { test, expect } = require('@playwright/test');
const { RBACPage } = require('./pages/rbac.page');
const { Logger } = require('../utils/logger');

test.describe('User Permission Management Tests', () => {

  test('TC-8410: Update user permissions and verify immediate effect', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8410: Updating user permissions');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    logger.info('Admin logged in');
    
    await rbacPage.navigateToRBACConfiguration();
    const userManagementLink = page.locator('[data-testid="user-management-link"]');
    await expect(userManagementLink).toBeVisible();
    await userManagementLink.click();
    await expect(rbacPage.rbacConfigurationInterface).toBeVisible();
    logger.info('User management interface displayed');
    
    const userSelector = page.locator('[data-testid="user-selector"]');
    await expect(userSelector).toBeVisible();
    await userSelector.click();
    const userOption = page.locator('[data-testid="user-test_user@example.com"]');
    await expect(userOption).toBeVisible();
    await userOption.click();
    logger.info('User selected for permission update');
    
    const roleDropdown = page.locator('[data-testid="role-dropdown"]');
    await expect(roleDropdown).toBeVisible();
    await roleDropdown.click();
    const newRoleOption = page.locator('[data-testid="role-Portfolio_Manager"]');
    await expect(newRoleOption).toBeVisible();
    await newRoleOption.click();
    const updateButton = page.locator('[data-testid="update-permissions-button"]');
    await expect(updateButton).toBeVisible();
    await updateButton.click();
    await expect(rbacPage.permissionUpdateSuccess).toBeVisible();
    logger.info('Role and permissions updated');
    
    await rbacPage.loginAsUser('test_user@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('Logged in as updated user');
    
    const createPortfolioLink = page.locator('[data-testid="create-portfolio-link"]');
    await expect(createPortfolioLink).toBeVisible();
    await createPortfolioLink.click();
    const portfolioCreationForm = page.locator('[data-testid="portfolio-creation-workflow"]');
    await expect(portfolioCreationForm).toBeVisible();
    logger.info('User can now create and edit portfolios immediately');
  });

  test('TC-8411: Log permission changes in audit trail', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8411: Logging permission changes');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    
    const userManagementLink = page.locator('[data-testid="user-management-link"]');
    await expect(userManagementLink).toBeVisible();
    await userManagementLink.click();
    
    const userSelector = page.locator('[data-testid="user-selector"]');
    await expect(userSelector).toBeVisible();
    await userSelector.click();
    const userOption = page.locator('[data-testid="user-audit_test_user@example.com"]');
    await expect(userOption).toBeVisible();
    await userOption.click();
    
    const roleDropdown = page.locator('[data-testid="role-dropdown"]');
    await expect(roleDropdown).toBeVisible();
    await roleDropdown.click();
    const newRoleOption = page.locator('[data-testid="role-Manager"]');
    await expect(newRoleOption).toBeVisible();
    await newRoleOption.click();
    const updateButton = page.locator('[data-testid="update-permissions-button"]');
    await expect(updateButton).toBeVisible();
    await updateButton.click();
    await expect(rbacPage.permissionUpdateSuccess).toBeVisible();
    logger.info('Permissions updated');
    
    await expect(rbacPage.auditTrailLink).toBeVisible();
    await rbacPage.auditTrailLink.click();
    await expect(rbacPage.auditLog).toBeVisible();
    await expect(rbacPage.auditLog).toContainText('Timestamp');
    await expect(rbacPage.auditLog).toContainText('Administrator: admin@example.com');
    await expect(rbacPage.auditLog).toContainText('User: audit_test_user@example.com');
    await expect(rbacPage.auditLog).toContainText('Previous Role: Analyst');
    await expect(rbacPage.auditLog).toContainText('New Role: Manager');
    logger.info('Permission change logged in audit trail');
  });

  test('TC-8412: Prevent invalid permission combinations', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8412: Testing invalid permission validation');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    
    const userManagementLink = page.locator('[data-testid="user-management-link"]');
    await expect(userManagementLink).toBeVisible();
    await userManagementLink.click();
    await expect(rbacPage.rbacConfigurationInterface).toBeVisible();
    logger.info('User management interface displayed');
    
    const userSelector = page.locator('[data-testid="user-selector"]');
    await expect(userSelector).toBeVisible();
    await userSelector.click();
    const userOption = page.locator('[data-testid="user-conflict_test_user@example.com"]');
    await expect(userOption).toBeVisible();
    await userOption.click();
    logger.info('User selected');
    
    const readOnlyCheckbox = page.locator('[data-testid="permission-Read_Only"]');
    await expect(readOnlyCheckbox).toBeVisible();
    await readOnlyCheckbox.check();
    const deleteCheckbox = page.locator('[data-testid="permission-Portfolio_Delete"]');
    await expect(deleteCheckbox).toBeVisible();
    await deleteCheckbox.check();
    logger.info('Conflicting permissions entered');
    
    const saveButton = page.locator('[data-testid="save-permissions-button"]');
    await expect(saveButton).toBeVisible();
    await saveButton.click();
    await expect(rbacPage.errorMessage).toBeVisible();
    await expect(rbacPage.errorMessage).toContainText('Permission assignment failed');
    await expect(rbacPage.errorMessage).toContainText('Conflicting permissions detected');
    await expect(rbacPage.errorMessage).toContainText('Read_Only role cannot include Delete permission');
    logger.info('System prevented conflicting permission assignment');
  });

});
