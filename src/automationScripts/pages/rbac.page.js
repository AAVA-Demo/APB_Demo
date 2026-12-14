const { expect } = require('@playwright/test');

exports.RBACPage = class RBACPage {
  constructor(page) {
    this.page = page;
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.loginButton = page.locator('[data-testid="login-button"]');
    this.adminPrivileges = page.locator('[data-testid="admin-privileges"]');
    this.rbacConfigurationLink = page.locator('[data-testid="rbac-configuration-link"]');
    this.rbacConfigurationInterface = page.locator('[data-testid="rbac-configuration-interface"]');
    this.createRoleButton = page.locator('[data-testid="create-role-button"]');
    this.roleNameInput = page.locator('[data-testid="role-name-input"]');
    this.permissionsCheckboxes = page.locator('[data-testid="permissions-checkboxes"]');
    this.saveRoleButton = page.locator('[data-testid="save-role-button"]');
    this.roleCreationSuccess = page.locator('[data-testid="role-creation-success"]');
    this.assignUsersButton = page.locator('[data-testid="assign-users-button"]');
    this.userEmailInput = page.locator('[data-testid="user-email-input"]');
    this.addUserButton = page.locator('[data-testid="add-user-button"]');
    this.userAssignmentSuccess = page.locator('[data-testid="user-assignment-success"]');
    this.userProfile = page.locator('[data-testid="user-profile"]');
    this.portfolioViewAccess = page.locator('[data-testid="portfolio-view-access"]');
    this.analyticsAccess = page.locator('[data-testid="analytics-access"]');
    this.reportGenerationAccess = page.locator('[data-testid="report-generation-access"]');
    this.portfolioCreationBlocked = page.locator('[data-testid="portfolio-creation-blocked"]');
    this.portfolioModificationBlocked = page.locator('[data-testid="portfolio-modification-blocked"]');
    this.adminFunctionsBlocked = page.locator('[data-testid="admin-functions-blocked"]');
    this.accessDeniedError = page.locator('[data-testid="access-denied-error"]');
    this.roleAssignmentSuccess = page.locator('[data-testid="role-assignment-success"]');
    this.portfolioEditAccess = page.locator('[data-testid="portfolio-edit-access"]');
    this.permissionsDisplay = page.locator('[data-testid="permissions-display"]');
    this.userManagementLink = page.locator('[data-testid="user-management-link"]');
    this.userSelector = page.locator('[data-testid="user-selector"]');
    this.updatePermissionsButton = page.locator('[data-testid="update-permissions-button"]');
    this.permissionUpdateSuccess = page.locator('[data-testid="permission-update-success"]');
    this.auditTrailLink = page.locator('[data-testid="audit-trail-link"]');
    this.auditLog = page.locator('[data-testid="audit-log"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
  }

  async navigateAsAdmin(username, password) {
    await this.page.goto('https://portfolio.example.com/admin');
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com');
  }

  async navigateToRBACConfiguration() {
    await expect(this.rbacConfigurationLink).toBeVisible();
    await this.rbacConfigurationLink.click();
  }

  async createNewRole(roleName, permissions) {
    await expect(this.createRoleButton).toBeVisible();
    await this.createRoleButton.click();
    await expect(this.roleNameInput).toBeVisible();
    await this.roleNameInput.fill(roleName);
    for (const permission of permissions) {
      const permissionCheckbox = this.page.locator(`[data-testid="permission-${permission}"]`);
      await expect(permissionCheckbox).toBeVisible();
      await permissionCheckbox.check();
    }
    await expect(this.saveRoleButton).toBeVisible();
    await this.saveRoleButton.click();
  }

  async assignUsersToRole(userEmails) {
    await expect(this.assignUsersButton).toBeVisible();
    await this.assignUsersButton.click();
    for (const email of userEmails) {
      await expect(this.userEmailInput).toBeVisible();
      await this.userEmailInput.fill(email);
      await expect(this.addUserButton).toBeVisible();
      await this.addUserButton.click();
    }
  }

  async loginAsUser(username, password) {
    await this.page.goto('https://portfolio.example.com');
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
    await expect(this.loginButton).toBeVisible();
    await this.loginButton.click();
  }

  async verifyAccessibleResources() {
    const viewPortfoliosLink = this.page.locator('[data-testid="view-portfolios-link"]');
    await expect(viewPortfoliosLink).toBeVisible();
    const analyticsLink = this.page.locator('[data-testid="analytics-link"]');
    await expect(analyticsLink).toBeVisible();
    const reportsLink = this.page.locator('[data-testid="reports-link"]');
    await expect(reportsLink).toBeVisible();
  }

  async verifyBlockedResources() {
    const createPortfolioLink = this.page.locator('[data-testid="create-portfolio-link"]');
    if (await createPortfolioLink.isVisible()) {
      await createPortfolioLink.click();
      await expect(this.portfolioCreationBlocked).toBeVisible();
    }
  }

  async attemptPortfolioCreation() {
    const createLink = this.page.locator('[data-testid="create-portfolio-link"]');
    await expect(createLink).toBeVisible();
    await createLink.click();
  }

  async attemptPortfolioModification() {
    const modifyLink = this.page.locator('[data-testid="modify-portfolio-link"]');
    await expect(modifyLink).toBeVisible();
    await modifyLink.click();
  }

  async assignMultipleRoles(username, roles) {
    await this.navigateToRBACConfiguration();
    await expect(this.userSelector).toBeVisible();
    await this.userSelector.click();
    const userOption = this.page.locator(`[data-testid="user-${username}"]`);
    await expect(userOption).toBeVisible();
    await userOption.click();
    for (const role of roles) {
      const roleCheckbox = this.page.locator(`[data-testid="role-${role}"]`);
      await expect(roleCheckbox).toBeVisible();
      await roleCheckbox.check();
    }
    const assignButton = this.page.locator('[data-testid="assign-roles-button"]');
    await expect(assignButton).toBeVisible();
    await assignButton.click();
  }

  async attemptViewPortfolios() {
    const viewLink = this.page.locator('[data-testid="view-portfolios-link"]');
    await expect(viewLink).toBeVisible();
    await viewLink.click();
  }

  async attemptGenerateReports() {
    const reportsLink = this.page.locator('[data-testid="generate-reports-link"]');
    await expect(reportsLink).toBeVisible();
    await reportsLink.click();
  }

  async attemptEditPortfolios() {
    const editLink = this.page.locator('[data-testid="edit-portfolios-link"]');
    await expect(editLink).toBeVisible();
    await editLink.click();
  }

  async verifyCumulativePermissions() {
    const permissionsButton = this.page.locator('[data-testid="view-permissions-button"]');
    await expect(permissionsButton).toBeVisible();
    await permissionsButton.click();
  }
};
