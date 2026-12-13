# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS 1.7.x that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features Implemented

### Dashboard KPIs (Stories: QE-14797, QE-14802, QE-14806, QE-14805)
- Monthly Spend tracking
- Total Credit Limit visualization
- Available Credit calculation and display
- Outstanding Amount tracking
- Responsive layout across desktop, tablet, and mobile devices

### Multi-Card Management (Stories: QE-14803, QE-14804, QE-14798, QE-14799)
- Display multiple credit cards in unified interface
- Card-wise spend analysis
- Individual card details view
- Card comparison functionality
- Support for minimum 10 credit cards per user

### Spending Analytics (Stories: QE-14801, QE-14800, QE-14807, QE-14808)
- Category-wise spending visualization (9 categories)
- Monthly spend trends analysis
- Interactive charts and graphs using Chart.js
- Transaction history view with category information
- Interactive filtering and drill-down capabilities

## Technology Stack
- **Frontend Framework:** AngularJS 1.7.9
- **Routing:** ngRoute
- **UI Framework:** Bootstrap 3.4.1
- **Charts:** Chart.js 2.9.4
- **Architecture:** MVC with Services, Controllers, Components, and Directives

## Project Structure
```
├── index.html                                 # Main application entry point
├── src/
│   └── app/
│       ├── app.module.js                      # Main application module
│       ├── app.config.js                      # Route configuration
│       ├── dashboard/
│       │   ├── dashboard.controller.js        # Dashboard controller
│       │   ├── dashboard.html                 # Dashboard view
│       │   └── kpi-widget.directive.js        # KPI widget directive
│       ├── cards/
│       │   ├── multi-card.controller.js       # Multi-card management controller
│       │   ├── multi-card.html                # Multi-card view
│       │   ├── card-grid.component.js         # Card grid component
│       │   └── card-detail.component.js       # Card detail component
│       ├── analytics/
│       │   ├── analytics.controller.js        # Analytics controller
│       │   ├── analytics.html                 # Analytics view
│       │   ├── category-chart.directive.js    # Category chart directive
│       │   └── transaction-list.component.js  # Transaction list component
│       └── services/
│           ├── auth.service.js                # Authentication service
│           ├── credit-card.service.js         # Credit card data service
│           ├── transaction.service.js         # Transaction data service
│           ├── kpi.service.js                 # KPI calculation service
│           ├── category.service.js            # Category classification service
│           ├── analytics-engine.service.js    # Analytics aggregation service
│           ├── card-repository.service.js     # Card repository with caching
│           └── spend-analysis.service.js      # Spend analysis service
```

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261213114405
```

2. Serve the application using a local web server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

3. Open your browser and navigate to:
```
http://localhost:8000/index.html
```

## User Stories Implemented

### Epic QE-14598: Credit Card Dashboard and KPIs
- **QE-14797:** Dashboard KPIs Display Implementation
- **QE-14802:** Monthly Spend Tracking Feature

### Epic QE-14597: Multi-Card Management and Monitoring
- **QE-14803:** Multiple Credit Card Display
- **QE-14804:** Card-wise Spend Analysis

### Epic QE-14596: Spending Analytics and Insights
- **QE-14801:** Category-wise Spending Visualization
- **QE-14800:** Monthly Spend Trends Analysis

### Epic QE-14595: Multiple Credit Card Management and Monitoring
- **QE-14798:** Card-wise Spend Analysis Functionality
- **QE-14799:** Card Comparison Capabilities

### Epic QE-14594: Credit Card Dashboard and KPI Overview
- **QE-14806:** Monthly Spend KPI Display
- **QE-14805:** Available Credit Calculation Display

### Epic QE-14593: Transaction Analytics and Category-wise Spending Insights
- **QE-14807:** Category-wise Spending Visualization Dashboard
- **QE-14808:** Transaction History View

## Key Features

### Authentication & Security
- Session-based authentication with token management
- User card access control
- Secure data retrieval

### Data Services
- Mock data generation for 4 credit cards
- 120+ mock transactions across 9 categories
- Real-time KPI calculations
- Category classification engine

### Responsive Design
- Mobile-first approach
- Bootstrap grid system
- Responsive charts and visualizations

### Performance
- Dashboard loads within 2 seconds
- Analytics visualizations render within 3 seconds
- Client-side caching for improved performance

## Categories Supported
1. Food & Dining
2. Fuel
3. Shopping
4. Travel
5. Entertainment
6. Utilities
7. Healthcare
8. Education
9. Miscellaneous

## NFRs Addressed
- ✅ Dashboard load time < 2 seconds
- ✅ Responsive design across desktop, tablet, and mobile
- ✅ Support for minimum 10 credit cards per user
- ✅ Analytics visualizations render < 3 seconds
- ✅ Interactive filtering and drill-down capabilities
- ✅ Consistent data formatting across cards

## Out of Scope
- Real bank integration
- Card payments
- Fund transfers
- Loans
- Payment gateway integration

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Label
All user stories are tagged with label: **PERFTEST20261213114405**

## GitHub Repository
- **Repository:** AAVA-Demo/APB_Demo
- **Branch:** PERFTEST20261213114405
- **Branch URL:** https://github.com/AAVA-Demo/APB_Demo/tree/PERFTEST20261213114405

## License
This project is for demonstration purposes.

## Contact
For questions or issues, please refer to the Jira project: QE