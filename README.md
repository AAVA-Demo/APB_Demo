# Credit Card Management Dashboard - PERFTEST20261213165433

## Overview
Complete AngularJS 1.7.x implementation for Credit Card Management Dashboard with KPI tracking, portfolio management, and spending analytics.

## Features
- **Dashboard KPIs**: Monthly spend, total credit limit, available credit, outstanding amounts
- **Card Portfolio Management**: View and manage multiple credit cards
- **Spending Analytics**: Monthly trends and category-wise spending analysis

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4

## Installation
1. Clone the repository
2. Serve the application using any HTTP server
3. Access via browser at the configured port

## Project Structure
```
├── index.html
├── assets/
│   └── css/
│       ├── dashboard.css
│       └── analytics.css
└── src/
    └── app/
        ├── app.module.js
        ├── app.config.js
        ├── services/
        ├── dashboard/
        ├── creditCard/
        └── analytics/
```

## API Endpoints
- GET /api/cards - Retrieve all credit cards
- GET /api/cards/:id - Retrieve specific card details
- GET /api/transactions/summary - Get transaction summary
- GET /api/transactions - Get transaction list
- GET /api/user/profile - Get user profile

## Epic Coverage
- QE-15984: Credit Card Dashboard and KPI Management
- QE-15983: Multiple Credit Card Management and Monitoring
- QE-15985: Spending Analytics and Trend Visualization

## User Stories Implemented
- QE-16248: Consolidated Dashboard KPI Display
- QE-16245: Real-Time Available Credit Calculation
- QE-16247: Multiple Credit Card Portfolio View
- QE-16249: Card-Wise Spend Analysis View
- QE-16250: Monthly Spend Trends Visualization
- QE-16246: Category-Wise Spending Analysis Dashboard