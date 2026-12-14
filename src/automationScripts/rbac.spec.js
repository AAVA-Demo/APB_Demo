const { test, expect } = require('@playwright/test');
const { RBACPage } = require('./pages/rbac.page');
const { Logger } = require('../utils/logger');

test.describe('Role-Based Access Control Tests', () => {

  test('TC-8407: Create role and assign permissions', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8407: Creating role with specific permissions');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(page).toHaveURL(/admin/);
    await expect(rbacPage.adminPrivileges).toBeVisible();
    logger.info('Application loaded with admin privileges');
    
    await rbacPage.navigateToRBACConfiguration();
    await expect(rbacPage.rbacConfigurationInterface).toBeVisible();
    logger.info('RBAC configuration interface displayed');
    
    await rbacPage.createNewRole('Portfolio_Analyst', ['View Portfolios', 'Run Analytics', 'Generate Reports']);
    await expect(rbacPage.roleCreationSuccess).toBeVisible();
    logger.info('Role created successfully');
    
    await rbacPage.assignUsersToRole(['analyst1@example.com', 'analyst2@example.com']);
    await expect(rbacPage.userAssignmentSuccess).toBeVisible();
    logger.info('Users assigned to role');
    
    await rbacPage.loginAsUser('analyst1@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('Logged in as assigned user');
    
    await rbacPage.verifyAccessibleResources();
    await expect(rbacPage.portfolioViewAccess).toBeVisible();
    await expect(rbacPage.analyticsAccess).toBeVisible();
    await expect(rbacPage.reportGenerationAccess).toBeVisible();
    logger.info('User can access permitted resources');
    
    await rbacPage.verifyBlockedResources();
    await expect(rbacPage.portfolioCreationBlocked).toBeVisible();
    await expect(rbacPage.portfolioModificationBlocked).toBeVisible();
    await expect(rbacPage.adminFunctionsBlocked).toBeVisible();
    logger.info('User cannot perform unauthorized actions');
  });

  test('TC-8408: Deny access for limited role permissions', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8408: Testing access denial for limited role');
    
    await rbacPage.navigate();
    
    await rbacPage.loginAsUser('limited_user@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('User logged in with Read_Only_Viewer role');
    
    await rbacPage.attemptPortfolioCreation();
    await expect(rbacPage.accessDeniedError).toBeVisible();
    await expect(rbacPage.accessDeniedError).toContainText('Access Denied');
    await expect(rbacPage.accessDeniedError).toContainText('You do not have permission to create portfolios');
    await expect(rbacPage.accessDeniedError).toContainText('Required role: Portfolio_Manager or higher');
    logger.info('Portfolio creation denied');
    
    await rbacPage.attemptPortfolioModification();
    await expect(rbacPage.accessDeniedError).toBeVisible();
    await expect(rbacPage.accessDeniedError).toContainText('Access Denied');
    await expect(rbacPage.accessDeniedError).toContainText('You do not have permission to modify portfolios');
    await expect(rbacPage.accessDeniedError).toContainText('Required role: Portfolio_Editor or higher');
    logger.info('Portfolio modification denied');
  });

  test('TC-8409: Enforce cumulative permissions for multi-role user', async ({ page }) => {
    const logger = new Logger();
    const rbacPage = new RBACPage(page);
    
    logger.info('Test Case 8409: Testing cumulative permissions');
    
    await rbacPage.navigateAsAdmin('admin@example.com', 'password');
    await expect(rbacPage.adminPrivileges).toBeVisible();
    
    await rbacPage.assignMultipleRoles('multi_role_user@example.com', ['Portfolio_Viewer', 'Report_Generator', 'Portfolio_Editor']);
    await expect(rbacPage.roleAssignmentSuccess).toBeVisible();
    logger.info('Multiple roles assigned to user');
    
    await rbacPage.loginAsUser('multi_role_user@example.com', 'password');
    await expect(rbacPage.userProfile).toBeVisible();
    logger.info('Logged in as multi-role user');
    
    await rbacPage.attemptViewPortfolios();
    await expect(rbacPage.portfolioViewAccess).toBeVisible();
    logger.info('View portfolios accessible');
    
    await rbacPage.attemptGenerateReports();
    await expect(rbacPage.reportGenerationAccess).toBeVisible();
    logger.info('Generate reports accessible');
    
    await rbacPage.attemptEditPortfolios();
    await expect(rbacPage.portfolioEditAccess).toBeVisible();
    logger.info('Edit portfolios accessible');
    
    await rbacPage.verifyCumulativePermissions();
    await expect(rbacPage.permissionsDisplay).toBeVisible();
    await expect(rbacPage.permissionsDisplay).toContainText('View');
    await expect(rbacPage.permissionsDisplay).toContainText('Generate Reports');
    await expect(rbacPage.permissionsDisplay).toContainText('Edit Portfolios');
    logger.info('Cumulative permissions correctly applied');
  });

});
