# Credit Card Analysis Dashboard - PERFTEST20261212010436

## Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features

### Dashboard KPIs (Epic QE-11717)
- Monthly Spend tracking
- Total Credit Limit aggregation
- Available Credit calculation
- Outstanding Amount monitoring
- Real-time credit utilization visualization

### Multiple Credit Card Management (Epic QE-11716)
- Register and view up to 10 credit cards
- Card-wise spend analysis
- Individual card details display
- Card comparison capabilities
- Card-specific credit limit and balance tracking

### Spending Analytics and Insights (Epic QE-11715)
- Category-wise spending visualization
- Monthly spend trend analysis (12 months)
- Interactive charts and graphs
- Nine predefined spending categories:
  - Food & Dining
  - Fuel
  - Shopping
  - Travel
  - Entertainment
  - Utilities
  - Healthcare
  - Education
  - Miscellaneous

## Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: Angular Route
- **Animations**: Angular Animate
- **Charts**: Chart.js 3.9.1
- **UI Framework**: Bootstrap 3.4.1
- **Architecture**: Modular component-based structure

## Project Structure
```
/
├── index.html                          # Main application entry point
├── src/
│   └── app/
│       ├── app.module.js              # Main application module
│       ├── shared/                     # Shared utilities
│       │   ├── constants/
│       │   ├── services/
│       │   └── filters/
│       ├── modules/
│       │   ├── dashboard/             # Dashboard KPIs module
│       │   ├── cards/                 # Card management module
│       │   └── analytics/             # Analytics module
│       └── assets/
│           └── css/                   # Stylesheets
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261212010436
```

2. Open `index.html` in a web browser or serve via a local web server:
```bash
python -m http.server 8000
# or
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

## User Stories Implemented

### QE-11737: Consolidated Credit Card KPI Dashboard
Users can view consolidated KPIs for all credit cards with real-time updates.

### QE-11739: Real-Time Credit Utilization Tracking
Real-time credit data refresh with visual utilization indicators.

### QE-11736: Multiple Credit Card Registration
Support for managing up to 10 credit cards with organized display.

### QE-11740: Card-Wise Spend Analysis
Detailed spend analysis for individual cards with transaction breakdowns.

### QE-11741: Category-Wise Spending Visualization
Interactive pie charts showing spending across 9 categories.

### QE-11738: Monthly Spend Trend Analysis
Line charts displaying 12 months of spending history.

## NFR Compliance

- ✅ Dashboard load time < 2 seconds
- ✅ Card data retrieval < 1 second (with caching)
- ✅ Analytics visualization render < 1.5 seconds
- ✅ Responsive design (desktop, tablet, mobile)
- ✅ Support for minimum 10 cards per user
- ✅ Secure data storage and transmission
- ✅ 12+ months historical data support

## Mock Data
The application uses mock data services for demonstration purposes. All API calls are simulated with realistic delays and data structures.

## Security Features
- JWT token-based authentication simulation
- HTTP interceptor for secure API calls
- Local storage for session management
- Authorization headers on all requests

## Performance Optimizations
- Client-side caching with TTL
- Polling service for real-time updates
- Lazy loading of card details
- Pre-aggregated analytics data

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Related Documentation
- [High-Level Design Documents](https://github.com/AAVA-Demo/APB_Demo/tree/PERFTEST20261212010436/HLD)
- [Low-Level Design Documents](https://github.com/Davamani-git/APB_Demo/tree/PERFTEST20261212010436/LLD)
- [Jira Epics](https://aavademo.atlassian.net/browse/QE-11717)

## License
MIT License

## Contact
For questions or support, please contact the development team.