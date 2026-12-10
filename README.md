# Credit Card Analysis Dashboard - Playwright Automation

## Project Overview
This repository contains comprehensive Playwright automation scripts for the Credit Card Analysis Dashboard application, covering all 18 test cases across 6 user stories.

## Test Coverage
- **QE-10971**: Multiple Credit Card Display (3 test cases)
- **QE-10970**: Card-wise Spending Analysis (3 test cases)
- **QE-10969**: Category-wise Spending Visualization (3 test cases)
- **QE-10968**: Monthly Spend Trend Analysis (3 test cases)
- **QE-10967**: Real-time Credit Availability Tracking (3 test cases)
- **QE-10966**: Consolidated Financial Metrics Dashboard (3 test cases)

## Architecture
- **Page Object Model (POM)**: All page interactions are encapsulated in page objects
- **Modular Design**: Separate page objects for Login, Dashboard, Card Management, and Analytics
- **Comprehensive Logging**: Winston logger for detailed test execution logs
- **Configuration Management**: Centralized config for environment settings
- **Test Data Management**: JSON-based test data for easy maintenance

## Prerequisites
- Node.js 18+ installed
- npm or yarn package manager

## Installation
```bash
npm install
npx playwright install
```

## Running Tests
```bash
# Run all tests
npm test

# Run tests in headed mode
npm run test:headed

# Debug tests
npm run test:debug

# Run tests with UI
npm run test:ui

# View test report
npm run report
```

## Project Structure
```
├── tests/
│   ├── creditCard.spec.js          # Main test suite
│   └── pages/
│       ├── login.page.js           # Login page object
│       ├── dashboard.page.js       # Dashboard page object
│       ├── cardManagement.page.js  # Card management page object
│       └── analytics.page.js       # Analytics page object
├── data/
│   ├── testData.json               # Test data
│   └── config.json                 # Configuration
├── utils/
│   └── logger.js                   # Winston logger
├── playwright.config.js            # Playwright configuration
├── package.json                    # Dependencies
└── README.md                       # This file
```

## Test Cases Implemented

### QE-10971 - Multiple Credit Card Display
1. **TC-001**: Verify multiple credit cards display with masked numbers and accurate balances within 500ms
2. **TC-002**: Verify error handling when backend service is unavailable without exposing sensitive data
3. **TC-003**: Verify visual differentiation between active and inactive cards with accurate balances

### QE-10970 - Card-wise Spending Analysis
1. **TC-001**: Verify card-wise spending comparison with accurate category-level details for 3 cards
2. **TC-002**: Verify error handling when transaction categorization service fails
3. **TC-003**: Verify uneven spending distribution display with accurate transaction counts and category breakdowns

### QE-10969 - Category-wise Spending Visualization
1. **TC-001**: Verify complete category spending visualization with accurate amounts and percentages for all 9 categories
2. **TC-002**: Verify empty data set handling with appropriate message and no errors
3. **TC-003**: Verify partial category data display with accurate amounts and percentages for 3 categories

### QE-10968 - Monthly Spend Trend Analysis
1. **TC-001**: Verify complete 12-month trend analysis with accurate monthly totals and trend indicators
2. **TC-002**: Verify incomplete historical data handling with appropriate notification
3. **TC-003**: Verify fluctuating spending pattern visualization with hover tooltips and highlighted extremes

### QE-10967 - Real-time Credit Availability Tracking
1. **TC-001**: Verify real-time credit update after single transaction within 30 seconds with timestamp
2. **TC-002**: Verify delayed data update warning when transaction processing exceeds 30 seconds
3. **TC-003**: Verify simultaneous multi-card transaction updates with accurate per-card calculations

### QE-10966 - Consolidated Financial Metrics Dashboard
1. **TC-001**: Verify consolidated KPI display with accurate calculations across all cards within 2 seconds
2. **TC-002**: Verify incomplete data handling with default values and warning indicator
3. **TC-003**: Verify real-time KPI update after recent transaction with accurate calculations

## Key Features
- ✅ Complete Page Object Model implementation
- ✅ Comprehensive error handling and negative testing
- ✅ Performance validation (500ms, 2 seconds thresholds)
- ✅ Real-time data update verification
- ✅ Security validation (masked card numbers, no sensitive data exposure)
- ✅ Detailed logging for debugging
- ✅ Cross-browser testing support (Chromium, Firefox, WebKit)
- ✅ HTML, JSON, and JUnit reporting
- ✅ Screenshot and video capture on failure

## Configuration
Update `data/config.json` to match your environment:
```json
{
  "baseUrl": "http://localhost:3000",
  "apiUrl": "http://localhost:3000/api",
  "timeout": 30000
}
```

## Test Data
Update `data/testData.json` with your test credentials and data.

## CI/CD Integration
This test suite is ready for CI/CD integration with:
- GitHub Actions
- Jenkins
- Azure DevOps
- GitLab CI

## Reporting
Test reports are generated in multiple formats:
- HTML report: `playwright-report/index.html`
- JSON report: `test-results/results.json`
- JUnit XML: `test-results/junit.xml`
- Execution logs: `test-execution.log`

## Best Practices Implemented
- ✅ Page Object Model for maintainability
- ✅ Separation of concerns (tests, pages, data, config)
- ✅ Comprehensive logging
- ✅ Error handling and retry logic
- ✅ Performance monitoring
- ✅ Security validation
- ✅ Cross-browser compatibility

## Support
For issues or questions, please contact the DevOps Integration team.

## License
ISC
