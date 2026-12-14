const { test, expect } = require('@playwright/test');
const { DataIngestionPipelinePage } = require('./pages/dataIngestionPipeline.page');
const { DataValidationPage } = require('./pages/dataValidation.page');
const { Logger } = require('../utils/logger');

test.describe('Data Validation and Transformation Tests', () => {

  test('TC-8369: Verify data availability after ingestion', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    const validationPage = new DataValidationPage(page);
    
    logger.info('Test Case 8369: Testing data availability after ingestion');
    
    await pipelinePage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded successfully');
    
    await validationPage.executePipeline('Portfolio_Daily_Ingestion');
    await expect(validationPage.pipelineExecutionSuccess).toBeVisible();
    logger.info('Pipeline executed successfully');
    
    await validationPage.navigateToReportingModule();
    await expect(validationPage.reportingModuleDataSelection).toBeVisible();
    logger.info('Reporting module loaded');
    
    await validationPage.queryIngestedData('Latest portfolio data from last ingestion run');
    await expect(validationPage.ingestedDataDisplay).toBeVisible();
    logger.info('Ingested data is immediately available');
    
    await validationPage.verifyDataQualityMetrics();
    await expect(validationPage.dataQualityMetrics).toBeVisible();
    await expect(validationPage.dataQualityMetrics).toContainText('completeness');
    await expect(validationPage.dataQualityMetrics).toContainText('accuracy');
    await expect(validationPage.dataQualityMetrics).toContainText('timeliness');
    logger.info('Data quality metrics recorded and displayed');
  });

  test('TC-8372: Transform and validate portfolio data', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    const validationPage = new DataValidationPage(page);
    
    logger.info('Test Case 8372: Testing data transformation and validation');
    
    await pipelinePage.navigate();
    
    await validationPage.ingestRawData('Upstream_Portfolio_Feed', '1000');
    await expect(validationPage.rawDataIngestionSuccess).toBeVisible();
    logger.info('Raw portfolio data ingested into staging area');
    
    await validationPage.executeTransformationProcess('Standard_Portfolio_Transform_v2.1');
    await expect(validationPage.transformationInProgress).toBeVisible();
    logger.info('Transformation rules applied to ingested records');
    
    await validationPage.verifyValidRecordsInCuratedDataset('950', 'Portfolio_Curated_Data');
    await expect(validationPage.curatedDatasetRecords).toBeVisible();
    await expect(validationPage.curatedDatasetRecords).toContainText('950');
    await expect(validationPage.transformationMetadata).toBeVisible();
    logger.info('Valid records stored in curated dataset with metadata');
  });

  test('TC-8373: Segregate invalid records during validation', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    const validationPage = new DataValidationPage(page);
    
    logger.info('Test Case 8373: Testing invalid record segregation');
    
    await pipelinePage.navigate();
    
    await validationPage.ingestMixedQualityData('Mixed_Quality_Portfolio_Feed', '1000', '50');
    await expect(validationPage.rawDataIngestionSuccess).toBeVisible();
    logger.info('Mixed quality data ingested');
    
    await validationPage.executeValidationRules(['Mandatory_Fields', 'Data_Type_Check', 'Business_Rules']);
    await expect(validationPage.validationInProgress).toBeVisible();
    logger.info('Validation rules executed');
    
    await validationPage.reviewInvalidRecords('50');
    await expect(validationPage.invalidRecordsDisplay).toBeVisible();
    await expect(validationPage.invalidRecordsDisplay).toContainText('50');
    await expect(validationPage.errorReasons).toContainText('Missing mandatory fields');
    await expect(validationPage.errorReasons).toContainText('Invalid data types');
    await expect(validationPage.errorReasons).toContainText('Business rule violations');
    logger.info('Invalid records flagged with specific failure reasons');
    
    await validationPage.verifyErrorDatasetAccessibility('Portfolio_Validation_Errors');
    await expect(validationPage.errorDataset).toBeVisible();
    await expect(validationPage.detailedErrorInfo).toBeVisible();
    logger.info('Invalid records accessible for correction workflow');
  });

  test('TC-8374: Block records failing critical validation', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    const validationPage = new DataValidationPage(page);
    
    logger.info('Test Case 8374: Testing critical validation rule enforcement');
    
    await pipelinePage.navigate();
    
    await validationPage.ingestDataWithCriticalFailures('Test_Portfolio_Feed', '25');
    await expect(validationPage.rawDataIngestionSuccess).toBeVisible();
    logger.info('Data with critical failures ingested');
    
    await validationPage.executeCriticalValidationRules(['Regulatory_Compliance_Check', 'Data_Integrity_Check']);
    await expect(validationPage.criticalValidationInProgress).toBeVisible();
    logger.info('Critical validation rules applied');
    
    await validationPage.verifyBlockedRecords('25', 'Critical_Validation_Failures.log');
    await expect(validationPage.blockedRecordsDisplay).toBeVisible();
    await expect(validationPage.blockedRecordsDisplay).toContainText('25');
    await expect(validationPage.errorLog).toBeVisible();
    logger.info('Records failing critical validation blocked from reporting');
    
    await validationPage.confirmReportingDatasetValidity('Portfolio_Reporting_Data');
    await expect(validationPage.reportingDataset).toBeVisible();
    await expect(validationPage.reportingDataset).not.toContainText('critical validation failure');
    logger.info('Reporting dataset contains only valid records');
  });

});
