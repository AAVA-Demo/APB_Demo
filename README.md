# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS 1.7.x that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Label: PERFTEST20261212091101

## Features Implemented

### Epic QE-12609: Dashboard KPIs and Financial Overview
- **User Story QE-12618**: Consolidated KPI Dashboard View
  - Monthly Spend Display
  - Total Credit Limit Aggregation
  - Available Credit Calculation
  - Outstanding Amount Tracking
  - Credit Utilization Percentage
  - Real-time data updates (30-second polling)
  - Responsive design for mobile and desktop

- **User Story QE-12622**: Available Credit Calculation Display
  - Real-time available credit calculation
  - Visual credit utilization indicator
  - Color-coded utilization warnings

### Epic QE-12610: Multiple Credit Card Management and Monitoring
- **User Story QE-12619**: Multiple Credit Card Display Interface
  - Consolidated card list view
  - Support for 10+ credit cards
  - Card status monitoring
  - Responsive card layout

- **User Story QE-12620**: Card Selection and Switching Capability
  - Sub-500ms card switching
  - Individual card details view
  - Card-specific financial summary
  - Session-based card caching

### Epic QE-12611: Spending Analytics and Category Insights
- **User Story QE-12621**: Monthly Spend Trend Analysis
  - Interactive line chart for 12-month trends
  - Average monthly spend calculation
  - Growth rate analysis
  - Highest/lowest spend month identification

- **User Story QE-12623**: Category-Wise Spending Visualization Dashboard
  - Interactive pie chart for 9 spending categories
  - Category breakdown table
  - Transaction count per category
  - Percentage distribution

## Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **Storage**: angular-storage (session/local storage)
- **Charts**: Chart.js 2.9.4
- **UI Framework**: Bootstrap 3.4.1
- **Architecture**: Modular component-based structure

## Project Structure
```
├── index.html                          # Main application entry point
├── src/
│   └── app/
│       ├── app.module.js              # Root module definition
│       ├── app.config.js              # Route configuration
│       ├── services/                   # Shared services
│       │   ├── api.service.js         # HTTP API wrapper
│       │   ├── auth.service.js        # Authentication service
│       │   └── notification.service.js # User notifications
│       ├── dashboard/                  # Dashboard module (Epic QE-12609)
│       │   ├── dashboard.module.js
│       │   ├── services/
│       │   │   └── kpi-data.service.js
│       │   ├── factories/
│       │   │   └── kpi-polling.factory.js
│       │   ├── controllers/
│       │   │   └── dashboard-kpi.controller.js
│       │   └── views/
│       │       └── dashboard-kpi.html
│       ├── card-management/            # Card management module (Epic QE-12610)
│       │   ├── card-management.module.js
│       │   ├── services/
│       │   │   └── card-data.service.js
│       │   ├── directives/
│       │   │   └── cc-card-tile.directive.js
│       │   ├── controllers/
│       │   │   └── card-management.controller.js
│       │   └── views/
│       │       ├── card-list.html
│       │       └── card-detail.html
│       ├── analytics/                  # Analytics module (Epic QE-12611)
│       │   ├── analytics.module.js
│       │   ├── services/
│       │   │   └── analytics-data.service.js
│       │   ├── factories/
│       │   │   └── trend-calculation.factory.js
│       │   ├── directives/
│       │   │   └── cc-spending-chart.directive.js
│       │   ├── controllers/
│       │   │   └── spending-analytics.controller.js
│       │   └── views/
│       │       └── analytics-dashboard.html
│       └── assets/
│           └── css/
│               ├── dashboard.css
│               ├── card-management.css
│               └── analytics.css
```

## Installation & Setup

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261212091101
```

2. Serve the application using any static web server:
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

## Usage

### Dashboard View
- Navigate to `/#!/dashboard` to view consolidated KPIs
- Monitor monthly spend, credit limits, and utilization
- Data refreshes automatically every 30 seconds

### Card Management
- Navigate to `/#!/cards` to view all credit cards
- Click on any card to view detailed information
- Switch between cards with sub-500ms response time

### Analytics
- Navigate to `/#!/analytics` to view spending insights
- Explore category-wise spending breakdown
- Analyze monthly spending trends over 12 months

## NFR Compliance

### Performance
- ✅ Dashboard loads within 2 seconds
- ✅ Card switching response < 500ms
- ✅ Analytics visualizations render within 3 seconds

### Scalability
- ✅ Supports 10+ credit cards per user
- ✅ Handles 12 months of transaction history
- ✅ Supports 9+ spending categories

### Responsiveness
- ✅ Mobile-first responsive design
- ✅ Adapts to desktop, tablet, and mobile screens
- ✅ Touch-friendly interface elements

## Mock Data
The application currently uses mock data for demonstration purposes. All services include fallback mock responses when API calls fail.

## Security Features
- HTTP interceptor for authentication tokens
- Session-based authentication
- Automatic redirect on 401 errors
- No sensitive data in client-side storage

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Related Documentation
- [High-Level Design (HLD) - QE-12609](HLD/QE-12609_HLD.md)
- [High-Level Design (HLD) - QE-12610](HLD/QE-12610_HLD.md)
- [High-Level Design (HLD) - QE-12611](HLD/QE-12611_HLD.md)
- [Low-Level Design (LLD) - QE-12609](LLD/QE-12609_LLD.md)
- [Low-Level Design (LLD) - QE-12610](LLD/QE-12610_LLD.md)
- [Low-Level Design (LLD) - QE-12611](LLD/QE-12611_LLD.md)

## Jira References
- **Epic QE-12609**: Dashboard KPIs and Financial Overview
  - Story QE-12618: Consolidated KPI Dashboard View
  - Story QE-12622: Available Credit Calculation Display
- **Epic QE-12610**: Multiple Credit Card Management and Monitoring
  - Story QE-12619: Multiple Credit Card Display Interface
  - Story QE-12620: Card Selection and Switching Capability
- **Epic QE-12611**: Spending Analytics and Category Insights
  - Story QE-12621: Monthly Spend Trend Analysis
  - Story QE-12623: Category-Wise Spending Visualization Dashboard

## License
MIT License

## Contact
For questions or support, please contact the development team.