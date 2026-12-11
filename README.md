# Credit Card Management Application

## Overview
AngularJS 1.7.x application for managing credit cards, viewing transactions, and analyzing spending patterns.

## Features
- Dashboard with KPIs (monthly spend, credit limits, available credit, outstanding amounts)
- Multiple credit card management
- Transaction history and details
- Spending analytics with interactive charts
- Responsive design for desktop, tablet, and mobile

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- HTML5, CSS3, JavaScript ES6

## Setup Instructions
1. Clone the repository
2. Open the project folder in VS Code
3. Install Live Server extension if not already installed
4. Right-click on `index.html` and select "Open with Live Server"
5. The application will open in your default browser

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
│       │   ├── api.factory.js
│       │   ├── creditCard.service.js
│       │   ├── transaction.service.js
│       │   └── analytics.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   └── dashboard.html
│       ├── transactions/
│       │   ├── transaction.module.js
│       │   ├── transaction.controller.js
│       │   ├── transaction-list.html
│       │   ├── transaction-detail.html
│       │   └── filters/
│       │       └── dateFormat.filter.js
│       └── analytics/
│           ├── analytics.module.js
│           ├── analytics.controller.js
│           ├── analytics.html
│           └── directives/
│               └── chart.directive.js
└── README.md
```

## User Stories Implemented

### QE-11793: View Consolidated Dashboard KPIs
- Dashboard displays monthly spend, total credit limit, available credit, and outstanding amounts
- KPIs aggregated across all credit cards
- Responsive card layout

### QE-11797: Manage Multiple Credit Cards
- View all registered credit cards
- Display individual card details and balances
- Card-specific information including limits and spending

### QE-11798: View Transaction History Across Cards
- Transaction list across all credit cards
- Transaction details including date, merchant, category, amount
- Pagination support for large transaction volumes

### QE-11794: Access Detailed Transaction Information
- Detailed view for each transaction
- Complete transaction information including merchant address, authorization code
- Navigation between list and detail views

### QE-11795: Visualize Monthly Spending Trends
- Interactive line chart showing monthly spending trends
- Historical data visualization
- Responsive chart rendering

### QE-11796: Analyze Category-Wise Spending Breakdown
- Pie chart showing spending distribution across 9 categories
- Categories: Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous
- Card-wise spending bar chart

## Mock Data
The application uses mock data for demonstration purposes. In production, replace mock service methods with actual API calls.

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Notes
- All paths are relative to the repository root
- Application is fully functional with mock data
- No build process required - runs directly in browser
- Authentication token handling implemented but requires backend integration