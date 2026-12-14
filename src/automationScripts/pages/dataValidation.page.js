const { expect } = require('@playwright/test');

exports.DataValidationPage = class DataValidationPage {
  constructor(page) {
    this.page = page;
    this.pipelineExecutionButton = page.locator('[data-testid="execute-pipeline-button"]');
    this.pipelineExecutionSuccess = page.locator('[data-testid="pipeline-execution-success"]');
    this.reportingModuleLink = page.locator('[data-testid="reporting-module-link"]');
    this.reportingModuleDataSelection = page.locator('[data-testid="reporting-data-selection"]');
    this.queryInput = page.locator('[data-testid="query-input"]');
    this.queryButton = page.locator('[data-testid="query-button"]');
    this.ingestedDataDisplay = page.locator('[data-testid="ingested-data-display"]');
    this.dataQualityMetrics = page.locator('[data-testid="data-quality-metrics"]');
    this.rawDataIngestionSuccess = page.locator('[data-testid="raw-data-ingestion-success"]');
    this.transformationInProgress = page.locator('[data-testid="transformation-in-progress"]');
    this.curatedDatasetRecords = page.locator('[data-testid="curated-dataset-records"]');
    this.transformationMetadata = page.locator('[data-testid="transformation-metadata"]');
    this.validationInProgress = page.locator('[data-testid="validation-in-progress"]');
    this.invalidRecordsDisplay = page.locator('[data-testid="invalid-records-display"]');
    this.errorReasons = page.locator('[data-testid="error-reasons"]');
    this.errorDataset = page.locator('[data-testid="error-dataset"]');
    this.detailedErrorInfo = page.locator('[data-testid="detailed-error-info"]');
    this.criticalValidationInProgress = page.locator('[data-testid="critical-validation-progress"]');
    this.blockedRecordsDisplay = page.locator('[data-testid="blocked-records-display"]');
    this.errorLog = page.locator('[data-testid="error-log"]');
    this.reportingDataset = page.locator('[data-testid="reporting-dataset"]');
    this.sourceInput = page.locator('[data-testid="source-input"]');
    this.recordsInput = page.locator('[data-testid="records-input"]');
    this.ingestButton = page.locator('[data-testid="ingest-button"]');
    this.transformationRulesDropdown = page.locator('[data-testid="transformation-rules-dropdown"]');
    this.executeTransformationButton = page.locator('[data-testid="execute-transformation-button"]');
    this.curatedDatasetInput = page.locator('[data-testid="curated-dataset-input"]');
    this.verifyCuratedButton = page.locator('[data-testid="verify-curated-button"]');
    this.invalidRecordsInput = page.locator('[data-testid="invalid-records-input"]');
    this.validationRulesCheckboxes = page.locator('[data-testid="validation-rules-checkboxes"]');
    this.executeValidationButton = page.locator('[data-testid="execute-validation-button"]');
    this.reviewInvalidButton = page.locator('[data-testid="review-invalid-button"]');
    this.errorDatasetInput = page.locator('[data-testid="error-dataset-input"]');
    this.verifyErrorDatasetButton = page.locator('[data-testid="verify-error-dataset-button"]');
    this.criticalFailuresInput = page.locator('[data-testid="critical-failures-input"]');
    this.criticalRulesCheckboxes = page.locator('[data-testid="critical-rules-checkboxes"]');
    this.executeCriticalValidationButton = page.locator('[data-testid="execute-critical-validation-button"]');
    this.blockedRecordsInput = page.locator('[data-testid="blocked-records-input"]');
    this.errorLogInput = page.locator('[data-testid="error-log-input"]');
    this.verifyBlockedButton = page.locator('[data-testid="verify-blocked-button"]');
    this.reportingDatasetInput = page.locator('[data-testid="reporting-dataset-input"]');
    this.confirmValidityButton = page.locator('[data-testid="confirm-validity-button"]');
  }

  async executePipeline(pipelineName) {
    const pipelineSelector = this.page.locator(`[data-testid="pipeline-${pipelineName}"]`);
    await expect(pipelineSelector).toBeVisible();
    await pipelineSelector.click();
    await expect(this.pipelineExecutionButton).toBeVisible();
    await this.pipelineExecutionButton.click();
  }

  async navigateToReportingModule() {
    await expect(this.reportingModuleLink).toBeVisible();
    await this.reportingModuleLink.click();
  }

  async queryIngestedData(query) {
    await expect(this.queryInput).toBeVisible();
    await this.queryInput.fill(query);
    await expect(this.queryButton).toBeVisible();
    await this.queryButton.click();
  }

  async verifyDataQualityMetrics() {
    const metricsButton = this.page.locator('[data-testid="view-quality-metrics-button"]');
    await expect(metricsButton).toBeVisible();
    await metricsButton.click();
  }

  async ingestRawData(source, recordCount) {
    await expect(this.sourceInput).toBeVisible();
    await this.sourceInput.fill(source);
    await expect(this.recordsInput).toBeVisible();
    await this.recordsInput.fill(recordCount);
    await expect(this.ingestButton).toBeVisible();
    await this.ingestButton.click();
  }

  async executeTransformationProcess(transformationRules) {
    await expect(this.transformationRulesDropdown).toBeVisible();
    await this.transformationRulesDropdown.click();
    const rulesOption = this.page.locator(`[data-testid="rules-option-${transformationRules}"]`);
    await expect(rulesOption).toBeVisible();
    await rulesOption.click();
    await expect(this.executeTransformationButton).toBeVisible();
    await this.executeTransformationButton.click();
  }

  async verifyValidRecordsInCuratedDataset(expectedCount, datasetName) {
    await expect(this.curatedDatasetInput).toBeVisible();
    await this.curatedDatasetInput.fill(datasetName);
    await expect(this.verifyCuratedButton).toBeVisible();
    await this.verifyCuratedButton.click();
  }

  async ingestMixedQualityData(source, totalRecords, invalidRecords) {
    await expect(this.sourceInput).toBeVisible();
    await this.sourceInput.fill(source);
    await expect(this.recordsInput).toBeVisible();
    await this.recordsInput.fill(totalRecords);
    await expect(this.invalidRecordsInput).toBeVisible();
    await this.invalidRecordsInput.fill(invalidRecords);
    await expect(this.ingestButton).toBeVisible();
    await this.ingestButton.click();
  }

  async executeValidationRules(rules) {
    for (const rule of rules) {
      const ruleCheckbox = this.page.locator(`[data-testid="validation-rule-${rule}"]`);
      await expect(ruleCheckbox).toBeVisible();
      await ruleCheckbox.check();
    }
    await expect(this.executeValidationButton).toBeVisible();
    await this.executeValidationButton.click();
  }

  async reviewInvalidRecords(expectedCount) {
    await expect(this.reviewInvalidButton).toBeVisible();
    await this.reviewInvalidButton.click();
  }

  async verifyErrorDatasetAccessibility(datasetName) {
    await expect(this.errorDatasetInput).toBeVisible();
    await this.errorDatasetInput.fill(datasetName);
    await expect(this.verifyErrorDatasetButton).toBeVisible();
    await this.verifyErrorDatasetButton.click();
  }

  async ingestDataWithCriticalFailures(source, criticalFailureCount) {
    await expect(this.sourceInput).toBeVisible();
    await this.sourceInput.fill(source);
    await expect(this.criticalFailuresInput).toBeVisible();
    await this.criticalFailuresInput.fill(criticalFailureCount);
    await expect(this.ingestButton).toBeVisible();
    await this.ingestButton.click();
  }

  async executeCriticalValidationRules(rules) {
    for (const rule of rules) {
      const ruleCheckbox = this.page.locator(`[data-testid="critical-rule-${rule}"]`);
      await expect(ruleCheckbox).toBeVisible();
      await ruleCheckbox.check();
    }
    await expect(this.executeCriticalValidationButton).toBeVisible();
    await this.executeCriticalValidationButton.click();
  }

  async verifyBlockedRecords(blockedCount, logFile) {
    await expect(this.blockedRecordsInput).toBeVisible();
    await this.blockedRecordsInput.fill(blockedCount);
    await expect(this.errorLogInput).toBeVisible();
    await this.errorLogInput.fill(logFile);
    await expect(this.verifyBlockedButton).toBeVisible();
    await this.verifyBlockedButton.click();
  }

  async confirmReportingDatasetValidity(datasetName) {
    await expect(this.reportingDatasetInput).toBeVisible();
    await this.reportingDatasetInput.fill(datasetName);
    await expect(this.confirmValidityButton).toBeVisible();
    await this.confirmValidityButton.click();
  }
};
