# Credit Card Analysis Dashboard - Playwright Automation

## Project Overview

This repository contains **production-ready Playwright JavaScript automation code** for the **Credit Card Analysis Dashboard** application. The automation framework follows the **Page Object Model (POM)** design pattern and covers all 18 test cases across 6 user stories.

---

## Test Coverage

### User Stories Automated

| Story ID | Story Title | Test Cases |
|----------|-------------|------------|
| **QE-10940** | Consolidated Financial Metrics Dashboard | 3 |
| **QE-10938** | Multiple Credit Card Display | 3 |
| **QE-10941** | Card-wise Spend Analysis | 3 |
| **QE-10937** | Category-wise Spending Visualization | 3 |
| **QE-10939** | Monthly Spend Trend Analysis | 3 |
| **QE-10936** | Responsive Multi-Device Dashboard Access | 3 |
| **TOTAL** | **6 User Stories** | **18 Test Cases** |

---

## Framework Architecture

### Directory Structure

```
project-root/
├── src/
│   └── automationScripts/
│       ├── dashboard.spec.js           # Dashboard KPI tests (QE-10940)
│       ├── cardManagement.spec.js      # Card management & analysis tests (QE-10938, QE-10941)
│       ├── analytics.spec.js           # Analytics & spending insights tests (QE-10937, QE-10939)
│       ├── responsive.spec.js          # Responsive design tests (QE-10936)
│       ├── pages/
│       │   ├── login.page.js           # Login page object
│       │   ├── dashboard.page.js       # Dashboard page object
│       │   ├── cardManagement.page.js  # Card management page object
│       │   └── analytics.page.js       # Analytics page object
│       └── utils/
│           └── logger.js               # Logging utility
├── playwright.config.js                # Playwright configuration
├── package.json                        # NPM dependencies
└── README.md                           # This file
```

---

## Key Features

✅ **Page Object Model (POM)** - All locators and actions encapsulated in page classes  
✅ **Zero Hardcoded URLs** - Base URL configured in `playwright.config.js`  
✅ **Playwright Native Waits** - Auto-waiting for elements, no explicit `waitForTimeout` unless necessary  
✅ **Comprehensive Logging** - Custom logger utility for all test actions  
✅ **Multi-Browser Support** - Chromium, Firefox, WebKit, Mobile Chrome, Mobile Safari, Tablet  
✅ **Responsive Design Testing** - Viewport-specific tests for mobile (375x667), narrow (320px), tablet (768x1024), desktop (1920x1080)  
✅ **NFR Validation** - Performance tests for 2-second dashboard load, 1-second card retrieval  
✅ **Error Handling** - Negative test cases for deactivated cards, empty states, insufficient data  
✅ **Zero Syntax Errors** - Production-ready code, fully executable  

---

## Prerequisites

- **Node.js** v16 or higher
- **NPM** v8 or higher

---

## Installation

```bash
# Clone the repository
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout CreditCardNew20261210131215

# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

---

## Configuration

### Base URL

Set the application base URL in `playwright.config.js` or via environment variable:

```javascript
baseURL: process.env.BASE_URL || 'https://your-app-url.com'
```

Or set environment variable:

```bash
export BASE_URL=https://your-app-url.com
```

---

## Running Tests

### Run All Tests

```bash
npm test
```

### Run Specific Test Suites

```bash
# Dashboard tests (QE-10940)
npm run test:dashboard

# Card Management tests (QE-10938, QE-10941)
npm run test:cards

# Analytics tests (QE-10937, QE-10939)
npm run test:analytics

# Responsive Design tests (QE-10936)
npm run test:responsive
```

### Run Tests by Browser

```bash
# Chromium
npm run test:chromium

# Firefox
npm run test:firefox

# WebKit (Safari)
npm run test:webkit

# Mobile Chrome
npm run test:mobile
```

### Run Tests in Headed Mode (with browser UI)

```bash
npm run test:headed
```

### Debug Mode

```bash
npm run test:debug
```

---

## Test Reports

After test execution, view the HTML report:

```bash
npm run report
```

Reports are generated in:
- **HTML Report:** `playwright-report/index.html`
- **JSON Report:** `test-results.json`
- **JUnit Report:** `junit-results.xml`

---

## Test Case Mapping

### Dashboard Tests (dashboard.spec.js)

| Test Case ID | Description |
|--------------|-------------|
| QE-10940 TS-001 TC-001 | Verify consolidated dashboard displays aggregated KPIs within 2 seconds |
| QE-10940 TS-002 TC-001 | Verify dashboard displays zero values correctly |
| QE-10940 TS-003 TC-001 | Verify dashboard performance, timestamp, and visual design |

### Card Management Tests (cardManagement.spec.js)

| Test Case ID | Description |
|--------------|-------------|
| QE-10938 TS-001 TC-001 | Verify multiple credit card portfolio displays 5 cards correctly |
| QE-10938 TS-002 TC-001 | Verify empty state message when no cards linked |
| QE-10938 TS-003 TC-001 | Verify system performance with 20 credit cards (max) |
| QE-10941 TS-001 TC-001 | Verify detailed metrics for selected credit card |
| QE-10941 TS-002 TC-001 | Verify error handling for deactivated credit card |
| QE-10941 TS-003 TC-001 | Verify card detail page for zero transactions |

### Analytics Tests (analytics.spec.js)

| Test Case ID | Description |
|--------------|-------------|
| QE-10937 TS-001 TC-001 | Verify category-wise spending displays all 9 categories |
| QE-10937 TS-002 TC-001 | Verify empty state message when no transactions |
| QE-10937 TS-003 TC-001 | Verify chart displays only categories with transactions |
| QE-10939 TS-001 TC-001 | Verify monthly trend analysis displays 12 months |
| QE-10939 TS-002 TC-001 | Verify insufficient data handling (less than 3 months) |
| QE-10939 TS-003 TC-001 | Verify seasonal spending variations are identified |

### Responsive Design Tests (responsive.spec.js)

| Test Case ID | Description |
|--------------|-------------|
| QE-10936 TS-001 TC-001 | Verify mobile layout on 375x667 viewport |
| QE-10936 TS-002 TC-001 | Verify layout on extremely narrow viewport (320px) |
| QE-10936 TS-003 TC-001 | Verify responsive layout across desktop, tablet, mobile |

---

## Page Object Classes

### LoginPage (`login.page.js`)
- `navigate()` - Navigate to login page
- `login(username, password)` - Perform login
- `getErrorMessage()` - Get login error message
- `isLoginSuccessful()` - Verify login success

### DashboardPage (`dashboard.page.js`)
- `waitForDashboardLoad()` - Wait for dashboard to load
- `getMonthlySpend()` - Get monthly spend KPI value
- `getTotalCreditLimit()` - Get total credit limit KPI
- `getAvailableCredit()` - Get available credit KPI
- `getOutstandingAmount()` - Get outstanding amount KPI
- `getLastUpdatedTimestamp()` - Get last updated timestamp
- `verifyKPICardsVisuallyDistinct()` - Verify KPI cards are visually distinct
- `verifyKPIIcons()` - Verify KPI icons present
- `getKPICardLayout()` - Get KPI card layout (horizontal/vertical/grid)
- `hasHorizontalScroll()` - Check for horizontal scrolling
- `getButtonSizes()` - Get button sizes for touch-friendliness
- `getFontSizes()` - Get font sizes for readability

### CardManagementPage (`cardManagement.page.js`)
- `navigateToMyCards()` - Navigate to My Cards page
- `getCardCount()` - Get number of cards displayed
- `getCardDetails(index)` - Get details of a specific card
- `selectCard(index)` - Select a card by index
- `selectCardByNumber(lastFourDigits)` - Select card by last 4 digits
- `searchCards(searchTerm)` - Search for cards
- `clearSearch()` - Clear search
- `getCreditLimitOnDetail()` - Get credit limit on detail page
- `getAvailableCreditOnDetail()` - Get available credit on detail page
- `getCurrentBalanceOnDetail()` - Get current balance on detail page
- `getUtilizationOnDetail()` - Get utilization percentage
- `isSpendingBreakdownVisible()` - Check if spending breakdown is visible
- `getSpendingCategories()` - Get spending categories

### AnalyticsPage (`analytics.page.js`)
- `navigateToAnalytics()` - Navigate to Analytics section
- `isCategoryChartVisible()` - Check if category chart is visible
- `getCategoryLabels()` - Get category labels
- `getCategorySpendingData()` - Get category spending amounts
- `getCategoryPercentages()` - Get category percentages
- `getTrendMonthLabels()` - Get month labels from trend chart
- `getMonthlySpendingData()` - Get monthly spending data
- `getPeakSpendingMonth()` - Get peak spending month
- `getSpendingIncreaseIndicators()` - Get spending increase indicators
- `getSpendingDecreaseIndicators()` - Get spending decrease indicators
- `getSeasonalInsights()` - Get seasonal insights

---

## Logging

All test actions are logged using the custom `Logger` utility:

```javascript
const { Logger } = require('../utils/logger');

Logger.info('Test started');
Logger.error('Test failed');
Logger.warn('Warning message');
Logger.debug('Debug information');
```

Logs include timestamps and severity levels for easy debugging.

---

## Best Practices Followed

1. **No Hardcoded Locators in Tests** - All locators in page objects
2. **Reusable Methods** - Common actions (login, navigation) reused across tests
3. **Playwright Auto-Waiting** - No explicit `waitForTimeout` unless necessary
4. **Assertions with expect** - All validations use Playwright `expect`
5. **Comprehensive Error Handling** - Negative test cases included
6. **NFR Validation** - Performance tests for load times
7. **Responsive Design Testing** - Multiple viewport sizes tested
8. **Zero Syntax Errors** - Code is production-ready

---

## CI/CD Integration

This framework is CI/CD ready. Example GitHub Actions workflow:

```yaml
name: Playwright Tests
on: [push, pull_request]
jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      - uses: actions/setup-node@v3
        with:
          node-version: 18
      - run: npm ci
      - run: npx playwright install --with-deps
      - run: npm test
      - uses: actions/upload-artifact@v3
        if: always()
        with:
          name: playwright-report
          path: playwright-report/
```

---

## Troubleshooting

### Tests Fail with "Element not found"
- Ensure the application is running and accessible at the configured `baseURL`
- Check if locators in page objects match the actual application elements
- Run tests in headed mode (`npm run test:headed`) to visually inspect

### Slow Test Execution
- Reduce `workers` in `playwright.config.js` for resource-constrained environments
- Increase `timeout` values if network is slow

### Browser Installation Issues
```bash
npx playwright install --with-deps
```

---

## Contact

For questions or issues, contact the **Senior Automation Framework Engineer** team.

---

## License

ISC License

---

**✅ All 18 test cases automated and production-ready!**
