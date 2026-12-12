# Credit Card Analysis Dashboard

## Project: PERFTEST20261212105319

This is a modern, responsive Credit Card Analysis Dashboard built with AngularJS that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features

### Dashboard KPIs
- Monthly Spend tracking
- Total Credit Limit aggregation
- Available Credit calculation
- Outstanding Amount display
- Multi-card consolidated view

### Transaction Management
- Comprehensive transaction listing
- Transaction detail views
- Multi-card transaction support
- Pagination for large datasets
- 12-month transaction history

### Spending Analytics
- Category-wise spending visualization (9 categories)
- Monthly spend trend analysis
- Interactive charts and graphs
- Card-wise spend comparison

### Card Management
- Multiple credit card display
- Individual card details
- Card-wise spend tracking
- Spending analysis per card

## Technology Stack

- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **UI Framework**: Bootstrap 3.4.1
- **Charts**: Chart.js 2.9.4
- **Architecture**: Modular component-based design

## Project Structure

```
/
├── index.html                          # Main application entry point
├── src/
│   └── app/
│       ├── app.module.js              # Main application module
│       ├── services/                   # Shared services
│       │   ├── authFactory.js         # Authentication service
│       │   ├── dashboardService.js    # Dashboard data service
│       │   ├── transactionApiService.js # Transaction API service
│       │   ├── analyticsService.js    # Analytics data service
│       │   └── cardApiService.js      # Card management service
│       ├── dashboard/                  # Dashboard module
│       │   ├── dashboardKPIController.js
│       │   ├── kpiWidget.js
│       │   ├── cardOverview.js
│       │   └── dashboard-kpi.html
│       ├── transactions/               # Transaction module
│       │   ├── transactionListController.js
│       │   ├── transactionDetailController.js
│       │   ├── transactionList.js
│       │   ├── transaction-list.html
│       │   └── transaction-detail.html
│       ├── analytics/                  # Analytics module
│       │   ├── analyticsController.js
│       │   ├── categoryChart.js
│       │   ├── trendChart.js
│       │   ├── spendingInsights.js
│       │   ├── categoryBreakdown.js
│       │   ├── analytics.html
│       │   └── transaction-analytics.html
│       └── card-management/            # Card management module
│           ├── cardManagementController.js
│           ├── cardManager.js
│           ├── cardDetails.js
│           ├── card-list.html
│           └── card-detail.html
```

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd APB_Demo
git checkout PERFTEST20261212105319
```

2. Open `index.html` in a web browser or serve via a local web server:
```bash
python -m http.server 8000
# or
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

## API Endpoints

The application expects the following API endpoints:

### Dashboard
- `GET /api/dashboard/kpis` - Retrieve dashboard KPI metrics
- `GET /api/cards` - Retrieve all credit cards

### Transactions
- `GET /api/transactions?page={page}&size={size}` - Retrieve paginated transactions
- `GET /api/transactions/{id}` - Retrieve transaction details

### Analytics
- `GET /api/analytics/category-spending` - Retrieve category-wise spending
- `GET /api/analytics/monthly-trends` - Retrieve monthly spending trends
- `GET /api/analytics/category-insights?months={months}` - Retrieve category insights
- `GET /api/analytics/trends/{categoryId}` - Retrieve trends for specific category

### Cards
- `GET /api/cards` - Retrieve all cards
- `GET /api/cards/{cardId}` - Retrieve card details
- `GET /api/cards/{cardId}/analysis` - Retrieve card spending analysis

## Non-Functional Requirements

- Dashboard load time: < 2 seconds
- Transaction retrieval: < 1 second
- Analytics visualization rendering: < 1.5 seconds
- Support for up to 10 credit cards per user
- Responsive design (desktop, tablet, mobile)
- Real-time data refresh capability
- 12-month historical data support

## Security

- JWT-based authentication via AuthFactory
- Authorization headers on all API requests
- Secure token storage in localStorage

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development

The application follows a modular architecture with separate modules for:
- Dashboard (dashboardModule)
- Transactions (transactionModule)
- Analytics (analyticsModule, transactionAnalyticsModule)
- Card Management (cardManagementModule)

Each module is self-contained with its own controllers, directives/components, and templates.

## License

Proprietary - All rights reserved

## Contact

For questions or support, please contact the development team.
