const { expect } = require('@playwright/test');

exports.DataIngestionPipelinePage = class DataIngestionPipelinePage {
  constructor(page) {
    this.page = page;
    this.pipelineConfigurationSection = page.locator('[data-testid="pipeline-configuration-section"]');
    this.dataSourceDropdown = page.locator('[data-testid="data-source-dropdown"]');
    this.connectionDetailsSection = page.locator('[data-testid="connection-details-section"]');
    this.scheduleInput = page.locator('[data-testid="schedule-input"]');
    this.dataMappingInput = page.locator('[data-testid="data-mapping-input"]');
    this.pipelineParametersConfirmation = page.locator('[data-testid="parameters-confirmation"]');
    this.slaInput = page.locator('[data-testid="sla-input"]');
    this.activatePipelineButton = page.locator('[data-testid="activate-pipeline-button"]');
    this.pipelineActivationSuccess = page.locator('[data-testid="pipeline-activation-success"]');
    this.hostInput = page.locator('[data-testid="host-input"]');
    this.usernameInput = page.locator('[data-testid="username-input"]');
    this.passwordInput = page.locator('[data-testid="password-input"]');
    this.connectionValidationInProgress = page.locator('[data-testid="connection-validation-progress"]');
    this.errorMessage = page.locator('[data-testid="error-message"]');
    this.saveButton = page.locator('[data-testid="save-button"]');
  }

  async navigate() {
    await this.page.goto('https://portfolio.example.com');
  }

  async navigateToPipelineConfiguration() {
    const pipelineConfigLink = this.page.locator('[data-testid="pipeline-configuration-link"]');
    await expect(pipelineConfigLink).toBeVisible();
    await pipelineConfigLink.click();
  }

  async selectUpstreamDataSource(sourceName) {
    await expect(this.dataSourceDropdown).toBeVisible();
    await this.dataSourceDropdown.click();
    const sourceOption = this.page.locator(`[data-testid="source-option-${sourceName}"]`);
    await expect(sourceOption).toBeVisible();
    await sourceOption.click();
  }

  async configurePipelineParameters(schedule, dataMapping) {
    await expect(this.scheduleInput).toBeVisible();
    await this.scheduleInput.fill(schedule);
    await expect(this.dataMappingInput).toBeVisible();
    await this.dataMappingInput.fill(dataMapping);
  }

  async activatePipeline(sla) {
    await expect(this.slaInput).toBeVisible();
    await this.slaInput.fill(sla);
    await expect(this.activatePipelineButton).toBeVisible();
    await this.activatePipelineButton.click();
  }

  async enterInvalidDataSourceConnection(host, username, password) {
    await expect(this.hostInput).toBeVisible();
    await this.hostInput.fill(host);
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
  }

  async attemptPipelineActivation() {
    await expect(this.activatePipelineButton).toBeVisible();
    await this.activatePipelineButton.click();
  }

  async configureWithInvalidCredentials(host, username, password) {
    await expect(this.hostInput).toBeVisible();
    await this.hostInput.fill(host);
    await expect(this.usernameInput).toBeVisible();
    await this.usernameInput.fill(username);
    await expect(this.passwordInput).toBeVisible();
    await this.passwordInput.fill(password);
  }

  async saveAndActivatePipeline() {
    await expect(this.saveButton).toBeVisible();
    await this.saveButton.click();
    await expect(this.activatePipelineButton).toBeVisible();
    await this.activatePipelineButton.click();
  }
};
