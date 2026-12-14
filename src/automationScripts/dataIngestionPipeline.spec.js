const { test, expect } = require('@playwright/test');
const { DataIngestionPipelinePage } = require('./pages/dataIngestionPipeline.page');
const { Logger } = require('../utils/logger');

test.describe('Data Ingestion Pipeline Tests', () => {

  test('TC-8368: Configure and activate valid data ingestion pipeline', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    
    logger.info('Test Case 8368: Starting data ingestion pipeline configuration test');
    
    await pipelinePage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    logger.info('Application loaded successfully');
    
    await pipelinePage.navigateToPipelineConfiguration();
    await expect(pipelinePage.pipelineConfigurationSection).toBeVisible();
    logger.info('Pipeline configuration interface displayed');
    
    await pipelinePage.selectUpstreamDataSource('UpstreamDB_Portfolio_01');
    await expect(pipelinePage.connectionDetailsSection).toBeVisible();
    logger.info('Upstream source selected and connection details displayed');
    
    await pipelinePage.configurePipelineParameters('Daily at 2:00 AM', 'Standard Portfolio Schema');
    await expect(pipelinePage.pipelineParametersConfirmation).toBeVisible();
    logger.info('Pipeline parameters configured successfully');
    
    await pipelinePage.activatePipeline('30 minutes');
    await expect(pipelinePage.pipelineActivationSuccess).toBeVisible();
    await expect(pipelinePage.pipelineActivationSuccess).toContainText('successfully ingested');
    logger.info('Pipeline activated and data ingested within SLA');
  });

  test('TC-8370: Attempt to configure pipeline with invalid upstream source', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    
    logger.info('Test Case 8370: Testing invalid upstream source handling');
    
    await pipelinePage.navigate();
    await expect(page).toHaveURL(/portfolio/);
    
    await pipelinePage.navigateToPipelineConfiguration();
    await expect(pipelinePage.pipelineConfigurationSection).toBeVisible();
    
    await pipelinePage.enterInvalidDataSourceConnection('InvalidDB_Host:9999', 'test', 'test');
    await expect(pipelinePage.connectionValidationInProgress).toBeVisible();
    logger.info('System attempting to validate connection');
    
    await pipelinePage.attemptPipelineActivation();
    await expect(pipelinePage.errorMessage).toBeVisible();
    await expect(pipelinePage.errorMessage).toContainText('Unable to connect to upstream source');
    await expect(pipelinePage.errorMessage).toContainText('Connection timeout');
    await expect(pipelinePage.errorMessage).toContainText('InvalidDB_Host:9999');
    logger.info('System correctly prevented activation with connectivity error');
  });

  test('TC-8371: Attempt to configure pipeline with invalid credentials', async ({ page }) => {
    const logger = new Logger();
    const pipelinePage = new DataIngestionPipelinePage(page);
    
    logger.info('Test Case 8371: Testing authentication failure handling');
    
    await pipelinePage.navigate();
    await pipelinePage.navigateToPipelineConfiguration();
    await expect(pipelinePage.pipelineConfigurationSection).toBeVisible();
    
    await pipelinePage.configureWithInvalidCredentials('ValidHost:5432', 'wronguser', 'wrongpass');
    await expect(pipelinePage.connectionValidationInProgress).toBeVisible();
    logger.info('System attempting connection validation');
    
    await pipelinePage.saveAndActivatePipeline();
    await expect(pipelinePage.errorMessage).toBeVisible();
    await expect(pipelinePage.errorMessage).toContainText('Authentication failed');
    await expect(pipelinePage.errorMessage).toContainText('Invalid credentials');
    logger.info('System prevented activation with authentication error');
  });

});
