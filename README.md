# Credit Card Analysis Dashboard

## Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS 1.7.x that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features
- **Dashboard KPIs**: Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount
- **Multiple Credit Cards**: View and manage up to 10 credit cards with individual details
- **Card Comparison**: Select and compare up to 2 cards side-by-side
- **Spending Analytics**: Category-wise spending breakdown across 9 predefined categories
- **Monthly Trends**: Interactive charts showing spending patterns over time
- **Transaction Filtering**: Filter transactions by category and date range
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- HTML5/CSS3

## Installation
1. Clone the repository
2. Open `index.html` in a modern web browser or serve via VS Code Live Server
3. No build process required - runs directly in browser

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── services/
│       │   ├── AuthService.js
│       │   ├── CreditCardDataService.js
│       │   ├── TransactionService.js
│       │   ├── UserProfileService.js
│       │   ├── KPICalculationService.js
│       │   ├── TransactionDataService.js
│       │   ├── AnalyticsService.js
│       │   └── CategorizationService.js
│       ├── dashboard/
│       │   ├── DashboardController.js
│       │   ├── dashboard.html
│       │   └── directives/
│       │       └── kpiWidget.js
│       ├── cardManager/
│       │   ├── CardManagerController.js
│       │   ├── card-manager.html
│       │   └── directives/
│       │       └── cardItem.js
│       └── analytics/
│           ├── TransactionAnalyticsController.js
│           ├── analytics.html
│           └── directives/
│               └── analyticsChart.js
└── README.md
```

## Usage
- Navigate to Dashboard to view consolidated KPIs
- Click "My Cards" to view and manage all credit cards
- Click "Analytics" to view spending insights and transaction history
- Select up to 2 cards for side-by-side comparison
- Filter transactions by category for detailed analysis

## Mock Data
The application uses mock data for demonstration purposes. In production, replace mock services with actual REST API calls.

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
MIT License