# Credit Card Management Application

## Overview
AngularJS 1.7.x application for managing credit cards, viewing dashboards, and analyzing spending patterns.

## Features
- **Dashboard**: View consolidated KPIs (monthly spend, credit limit, available credit, outstanding amount)
- **Card Management**: Manage multiple credit cards with detailed card-wise spend analysis
- **Analytics**: Interactive charts for category-wise spending and monthly trends

## Tech Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- HTML5, CSS3, ES6 JavaScript

## Setup
1. Clone repository
2. Open `index.html` in VS Code Live Server or any static web server
3. Navigate to http://localhost:5500 (or your server port)

## Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── styles/
│       │   └── app.css
│       ├── services/
│       │   ├── auth.service.js
│       │   ├── credit-card-data.service.js
│       │   ├── kpi.service.js
│       │   ├── user-profile.service.js
│       │   ├── credit-card.service.js
│       │   ├── spend-analysis.service.js
│       │   ├── transaction.service.js
│       │   └── category.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   └── views/
│       │       └── dashboard.html
│       ├── credit-card/
│       │   ├── credit-card.module.js
│       │   ├── controllers/
│       │   │   └── card-management.controller.js
│       │   ├── directives/
│       │   │   └── card-details-card.directive.js
│       │   └── views/
│       │       └── card-management.html
│       └── analytics/
│           ├── analytics.module.js
│           ├── controllers/
│           │   └── analytics.controller.js
│           ├── directives/
│           │   └── spending-chart.directive.js
│           └── views/
│               └── spending-analytics.html
```

## User Stories Implemented
- QE-14189: Dashboard KPI Display System
- QE-14185: Responsive Multi-Card Portfolio View
- QE-14188: Category-Wise Spending Visualization
- QE-14186: Monthly Spend Trend Analysis
- QE-14187: Card-Wise Spend Analysis
- QE-14184: Multiple Credit Card Display

## Notes
- Mock data services used for demonstration
- All paths follow src/app/ structure
- Responsive design for mobile, tablet, desktop
- Auto-refresh dashboard every 5 minutes
- Interactive charts with Chart.js