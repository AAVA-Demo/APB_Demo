# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features

### Dashboard KPIs (QE-17324, QE-17326)
- **Consolidated Multi-Card Financial Dashboard**: View all credit card KPIs in one place
- **Real-Time Credit Utilization Tracking**: Monitor available credit and outstanding amounts with automatic updates
- Monthly Spend display
- Total Credit Limit calculation
- Available Credit tracking
- Outstanding Amount monitoring
- Credit Utilization percentage with visual progress bar

### Multi-Card Management (QE-17327, QE-17325)
- **Multi-Card Display and Selection**: Manage up to 10 credit cards from a single interface
- **Card-Wise Spend Analysis**: Compare spending across multiple cards
- Instant card switching with pre-loaded data
- Individual card details view
- Card-specific credit limit and balance tracking
- Card comparison capabilities

### Spending Analytics (QE-17329, QE-17328)
- **Category-Wise Spending Breakdown**: Interactive pie chart visualization
- **Monthly Spending Trends**: Line chart showing spending patterns over time
- 9 spending categories:
  - Food & Dining
  - Fuel
  - Shopping
  - Travel
  - Entertainment
  - Utilities
  - Healthcare
  - Education
  - Miscellaneous
- Transaction history (12 months)
- Interactive filtering and drill-down capabilities

## Technical Architecture

### Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **UI Framework**: Bootstrap 3.4.1
- **Charts**: Chart.js 2.9.4
- **Architecture Pattern**: MVC with Services, Factories, and Directives

### Project Structure
```
├── index.html                          # Main application entry point
├── src/
│   └── app/
│       ├── app.module.js              # Main AngularJS module
│       ├── app.config.js              # Route configuration
│       ├── controllers/
│       │   ├── dashboardController.js  # Dashboard KPIs controller
│       │   ├── multiCardController.js  # Multi-card management controller
│       │   └── analyticsController.js  # Analytics controller
│       ├── services/
│       │   ├── authService.js         # Authentication service
│       │   ├── creditCardService.js   # Credit card data service
│       │   ├── userProfileService.js  # User profile service
│       │   ├── cardDataService.js     # Card details service with caching
│       │   ├── transactionService.js  # Transaction data service
│       │   └── categoryService.js     # Category classification service
│       ├── factories/
│       │   ├── dataAggregationFactory.js      # KPI aggregation
│       │   ├── cardAggregationFactory.js      # Multi-card aggregation
│       │   └── analyticsEngineFactory.js      # Analytics processing
│       ├── directives/
│       │   ├── kpiCardDirective.js           # KPI card component
│       │   ├── cardListDirective.js          # Card list component
│       │   ├── chartDirective.js             # Generic chart component
│       │   └── spendingChartDirective.js     # Spending charts component
│       ├── views/
│       │   ├── dashboard/
│       │   │   └── dashboard.html            # Dashboard view
│       │   ├── cards/
│       │   │   └── multi-card-view.html      # Multi-card view
│       │   └── analytics/
│       │       └── spending-analytics.html   # Analytics view
│       └── styles/
│           ├── dashboard.css                 # Dashboard styles
│           ├── cards.css                     # Card management styles
│           └── analytics.css                 # Analytics styles
└── README.md
```

### Component Architecture

#### Dashboard Module (Epic QE-17178)
- **DashboardController**: Manages KPI display and real-time updates
- **DataAggregationFactory**: Aggregates data from multiple cards
- **kpiCardDirective**: Reusable KPI display component
- **Features**: Auto-refresh every 45 seconds, responsive layout

#### Multi-Card Module (Epic QE-17176)
- **MultiCardController**: Handles card selection and switching
- **CardAggregationFactory**: Consolidates card data
- **cardListDirective**: Interactive card list component
- **Features**: Instant card switching, card comparison

#### Analytics Module (Epic QE-17177)
- **AnalyticsController**: Manages analytics data and filtering
- **AnalyticsEngineFactory**: Processes transaction data
- **spendingChartDirective**: Renders interactive charts
- **Features**: Category breakdown, monthly trends, 12-month history

## Non-Functional Requirements

### Performance
- Dashboard load time: < 2 seconds
- Analytics rendering: < 3 seconds
- Card switching: Instantaneous (client-side state change)
- Real-time updates: 45-60 second intervals

### Scalability
- Support up to 10 credit cards per user
- Handle 12 months of transaction history
- Support concurrent viewing by multiple users

### Responsiveness
- Mobile-first design with Bootstrap grid system
- Responsive charts that adapt to screen size
- Touch-friendly interface for mobile devices

### Security
- Session-based authentication
- Masked card numbers (last 4 digits only)
- No sensitive data in client-side code

## Installation & Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd APB_Demo
```

2. Serve the application using any HTTP server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

3. Open browser and navigate to:
```
http://localhost:8000
```

## User Stories Implemented

### Epic QE-17178: Dashboard KPIs
- **QE-17324**: Consolidated Multi-Card Financial Dashboard
- **QE-17326**: Real-Time Credit Utilization Tracking

### Epic QE-17176: Multi-Card Management
- **QE-17327**: Multi-Card Display and Selection
- **QE-17325**: Card-Wise Spend Analysis

### Epic QE-17177: Spending Analytics
- **QE-17329**: Category-Wise Spending Breakdown Visualization
- **QE-17328**: Monthly Spending Trends Analysis

## Mock Data

The application uses mock data for demonstration purposes:
- 3 sample credit cards (Visa, MasterCard, Amex)
- 18 sample transactions across 9 categories
- 3 months of transaction history

## Future Enhancements

### Out of Scope (Current Release)
- Real bank integration
- Card payments
- Fund transfers
- Loans
- Payment gateway integration
- Predictive analytics
- Budget recommendations
- Card application or closure

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Label
All components are tagged with label: **PERFTEST20261213180000**

## License
This project is part of the APB Demo repository.

## Contact
For questions or support, please contact the development team.

---

**Version**: 1.0.0  
**Last Updated**: 2024  
**Branch**: PERFTEST20261213180000