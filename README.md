# Credit Card Dashboard Application

## Overview
AngularJS 1.7.x application for managing credit cards, viewing KPIs, and analyzing spending patterns.

## Features
- Dashboard with KPIs (Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount)
- Multiple credit card management with unified interface
- Card selection and switching
- Spending analytics with category-wise breakdown
- Monthly spend trend visualization
- Interactive charts using Chart.js

## Setup
1. Clone the repository
2. Open `index.html` in VS Code Live Server
3. Navigate to http://localhost:5500

## Technology Stack
- AngularJS 1.7.9
- Angular UI Router 1.0.30
- Chart.js 2.9.4
- Bootstrap 3.4.1

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── services/
│       │   ├── auth.service.js
│       │   ├── credit-card-data.service.js
│       │   ├── transaction-data.service.js
│       │   ├── kpi-calculator.service.js
│       │   ├── analytics-engine.service.js
│       │   └── user-profile.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   └── dashboard.view.html
│       ├── card-management/
│       │   ├── card-management.module.js
│       │   ├── card-management.controller.js
│       │   ├── card-list.view.html
│       │   └── card-detail.view.html
│       ├── analytics/
│       │   ├── analytics.module.js
│       │   ├── analytics.controller.js
│       │   └── analytics-dashboard.view.html
│       └── directives/
│           └── chart.directive.js
```

## Mock Data
The application uses mock data for demonstration purposes:
- 5 credit cards with various statuses
- 200 mock transactions across 12 months
- 9 spending categories

## Routes
- `/dashboard` - KPI Dashboard
- `/cards` - Credit Card List
- `/cards/:cardId` - Card Details
- `/analytics` - Spending Analytics

## Browser Support
Modern browsers with ES5 support (Chrome, Firefox, Safari, Edge)
