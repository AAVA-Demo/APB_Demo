# Credit Card Management Dashboard

## Overview
A comprehensive AngularJS 1.7.x application for managing multiple credit cards with dashboard KPIs, spending analytics, and transaction insights.

## Features
- **Dashboard**: View key performance indicators including monthly spend, total credit limit, available credit, and outstanding amounts
- **Multiple Card Management**: Manage up to 10+ credit cards with card selection and switching capabilities
- **Transaction Analytics**: Interactive visualizations for category-wise spending and monthly trends
- **Spending Insights**: Detailed insights with filtering and drill-down capabilities across 9 spending categories

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4 with Angular-Chart.js
- Font Awesome 4.7.0

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── services/
│       │   ├── auth.factory.js
│       │   ├── http-interceptor.service.js
│       │   └── mock-data.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── services/
│       │   ├── controllers/
│       │   ├── directives/
│       │   └── views/
│       ├── multiCard/
│       │   ├── multiCard.module.js
│       │   ├── services/
│       │   ├── controllers/
│       │   ├── directives/
│       │   └── views/
│       ├── analytics/
│       │   ├── analytics.module.js
│       │   ├── services/
│       │   ├── controllers/
│       │   ├── directives/
│       │   └── views/
│       └── insights/
│           ├── insights.module.js
│           ├── services/
│           ├── controllers/
│           ├── directives/
│           └── views/
```

## Installation
1. Clone the repository
2. Open `index.html` in a web browser (requires internet connection for CDN resources)
3. For local development, serve via a local web server:
   ```bash
   python -m http.server 8000
   # or
   npx http-server
   ```
4. Navigate to `http://localhost:8000`

## Usage
- **Dashboard**: View consolidated KPIs for all credit cards
- **My Cards**: Browse all registered cards, click to view detailed information
- **Analytics**: Explore category-wise spending and monthly trends with interactive charts
- **Insights**: Filter spending by category and view detailed breakdowns

## Features by Epic

### Epic QE-15744 & QE-15723: Credit Card Dashboard and KPIs
- Monthly spend tracking
- Total credit limit display
- Available credit calculation
- Outstanding amount monitoring
- Real-time auto-refresh (30-second intervals)
- Responsive design for all devices

### Epic QE-15745 & QE-15722: Multiple Credit Card Management
- Display up to 10+ credit cards
- Card selection and switching
- Individual card details view
- Card-specific spending analysis
- Secure card number display (last 4 digits)

### Epic QE-15743 & QE-15724: Spending Analytics and Insights
- Category-wise spending visualization (9 categories)
- Monthly spend trends over 12 months
- Interactive pie and line charts
- Transaction aggregation and filtering
- Drill-down capabilities

## Non-Functional Requirements
- Dashboard loads within 2 seconds
- Analytics visualizations render within 2-3 seconds
- Card switching with minimal latency (<500ms)
- Responsive across desktop, tablet, and mobile devices
- Support for minimum 10 credit cards per user

## Security Features
- HTTP interceptor for authentication headers
- Session-based token management
- Secure card number masking
- User ID validation

## Mock Data
The application uses mock data services for demonstration purposes. In production, replace `MockDataService` with actual API integrations.

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Future Enhancements
- Real bank integration
- Payment processing
- Budget recommendations
- Predictive analytics
- Push notifications

## License
MIT License

## Label
PERFTEST20261213165359