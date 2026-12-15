# Credit Card Management Dashboard

## Overview
AngularJS 1.7.x application for credit card portfolio management with KPI monitoring, multi-card management, and spending analytics.

## Features
- **Dashboard KPI Monitoring**: Real-time view of monthly spend, credit limits, available credit, and outstanding amounts
- **Multiple Credit Card Management**: View and manage multiple cards with detailed information
- **Spending Analytics**: Category-wise spending visualization and monthly trend analysis

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- HTML5/CSS3

## Project Structure
```
/
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.routes.js
│       ├── styles/
│       │   └── app.css
│       ├── services/
│       │   ├── kpiService.js
│       │   ├── cardService.js
│       │   └── transactionService.js
│       └── modules/
│           ├── dashboard/
│           │   ├── controllers/
│           │   │   └── dashboardController.js
│           │   └── views/
│           │       └── dashboard.html
│           ├── cards/
│           │   ├── controllers/
│           │   │   └── cardManagementController.js
│           │   └── views/
│           │       ├── card-list.html
│           │       └── card-details.html
│           └── analytics/
│               ├── controllers/
│               │   └── spendingAnalyticsController.js
│               ├── directives/
│               │   ├── categoryChartDirective.js
│               │   └── trendChartDirective.js
│               └── views/
│                   └── spending-analytics.html
```

## Installation & Running
1. Clone the repository
2. Open the project folder in VS Code
3. Install Live Server extension
4. Right-click on index.html and select "Open with Live Server"
5. Application will open at http://localhost:5500

## User Stories Implemented
- QE-18724: Dashboard KPI Display and Monitoring
- QE-18723: Responsive Multi-Device Dashboard Access
- QE-18727: Multiple Credit Card Display Interface
- QE-18725: Card Selection and Details View
- QE-18726: Category-Wise Spending Visualization
- QE-18728: Monthly Spend Trend Analysis

## Mock Data
The application uses mock data services for demonstration. All services return simulated data with realistic values.

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Responsive Design
Fully responsive across desktop, tablet, and mobile devices using Bootstrap grid system.