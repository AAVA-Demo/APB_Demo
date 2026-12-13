# Credit Card Dashboard Application

## Overview
AngularJS 1.7.x-based Credit Card Dashboard application providing KPI monitoring, card management, spending analytics, and transaction management.

## Features
- Dashboard with KPIs (Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount)
- Multiple Credit Card Management
- Category-wise Spending Analytics (9 categories)
- Monthly Spend Trends
- Transaction Management with Search & Filtering
- Responsive Design (Bootstrap 4)

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 4.5.2
- Chart.js 2.9.4

## Setup
1. Clone the repository
2. Open index.html in VS Code Live Server
3. Application runs on http://localhost:5500 (or your Live Server port)

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── styles/
│       ├── services/
│       ├── factories/
│       ├── directives/
│       ├── dashboard/
│       ├── cardManagement/
│       ├── cardVisualization/
│       ├── analytics/
│       ├── categoryAnalytics/
│       ├── spendingAnalytics/
│       └── transactions/
```

## User Stories Implemented
- QE-15078: Dashboard KPI Display System
- QE-15084: Real-Time Financial Data Refresh
- QE-15085: Category-Wise Spending Visualization
- QE-15082: Monthly Spend Trend Analysis
- QE-15083: Multiple Credit Card Display
- QE-15081: Individual Card Details View
- QE-15079: Consolidated Multi-Card Dashboard View
- QE-15080: Responsive Dashboard Layout Design
- QE-15092: Interactive Spending Category Analytics
- QE-15093: Card-Wise Spend Analysis
- QE-15095: Multi-Card Transaction History Listing
- QE-15097: Transaction Search and Filtering
- QE-15096: Monthly Spend Trends Visualization
- QE-15100: Transaction Categorization Across Categories
- QE-15103: KPI Dashboard Display System
- QE-15098: Multi-Card Consolidated View
- QE-15104: Card-Wise Spend Analysis Display
- QE-15105: Card Selection and Filtering
- QE-15106: Card Registration and Listing
- QE-15107: Card Comparison Capabilities
- QE-15108: Consolidated KPI Dashboard Display
- QE-15109: Responsive Multi-Device Dashboard Layout
- QE-15110: Category-Wise Spending Visualization System
- QE-15111: Historical Trend Analysis

## Notes
- Mock data is used for API responses
- Real-time refresh implemented via $interval (30s polling)
- All paths follow src/app/ structure as per requirements
- No unit tests included as per instructions