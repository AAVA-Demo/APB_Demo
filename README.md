# Credit Card Analysis Dashboard

## Overview
AngularJS 1.7.x application for credit card portfolio management and spending analytics.

## Features
- Dashboard KPIs (Monthly Spend, Credit Limits, Available Credit, Outstanding)
- Multi-Card Management and Tracking
- Spending Analytics with Category-wise and Monthly Trend Visualizations

## Running the Application
1. Open the project folder in VS Code
2. Install Live Server extension
3. Right-click on `index.html` and select "Open with Live Server"
4. Navigate to http://localhost:5500 (or the port shown by Live Server)

## User Stories Implemented
- QE-12628: Consolidated Dashboard KPI View
- QE-12629: Real-Time Credit Utilization Monitoring
- QE-12626: Multiple Credit Card Display
- QE-12624: Card-Wise Spend Tracking
- QE-12627: Category-Wise Spending Analysis
- QE-12625: Monthly Spend Trend Visualization

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- HTML5, CSS3, JavaScript ES6

## Project Structure
```
/
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── styles/
│       │   └── app.css
│       ├── services/
│       │   ├── apiInterceptor.service.js
│       │   ├── auth.service.js
│       │   ├── encryption.service.js
│       │   ├── creditCardAggregation.service.js
│       │   ├── transactionProcessing.service.js
│       │   ├── cardRepository.service.js
│       │   ├── analyticsEngine.service.js
│       │   ├── categoryClassification.service.js
│       │   └── dataAggregation.service.js
│       ├── factories/
│       │   ├── creditCardData.factory.js
│       │   ├── cardIssuer.factory.js
│       │   └── transactionData.factory.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   └── dashboard.html
│       ├── cardManagement/
│       │   ├── cardManagement.module.js
│       │   ├── cardManagement.controller.js
│       │   └── cardManagement.html
│       ├── analytics/
│       │   ├── analytics.module.js
│       │   ├── analytics.controller.js
│       │   └── analytics.html
│       └── directives/
│           ├── creditCardTile.directive.js
│           ├── creditCardTile.template.html
│           └── spendingChart.directive.js
```

## Notes
- Mock data is used for demonstration purposes
- All API endpoints return fallback mock data when backend is unavailable
- Card numbers are masked for security
- Real-time refresh functionality implemented with 30-second cache
