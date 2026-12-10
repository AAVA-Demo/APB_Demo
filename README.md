# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features

### Dashboard KPIs
- Monthly Spend tracking
- Total Credit Limit overview
- Available Credit display
- Outstanding Amount monitoring

### Multiple Credit Cards Management
- View all credit cards in portfolio
- Individual card details with last 4 digits
- Credit utilization tracking per card

### Transaction Management
- Complete transaction history across all cards
- Filter transactions by specific credit card
- Transaction details including date, merchant, amount, category, and status
- Responsive transaction list view

### Analytics & Insights
- **Category-wise Spending**: Visual breakdown across 9 categories
  - Food & Dining
  - Fuel
  - Shopping
  - Travel
  - Entertainment
  - Utilities
  - Healthcare
  - Education
  - Miscellaneous
- **Monthly Spend Trends**: Interactive line chart showing spending patterns over time
- **Card-wise Spend Analysis**: Bar chart comparing spending across different cards

## Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **UI Framework**: Bootstrap 3.4.1
- **Charts**: Chart.js 2.9.4
- **Architecture**: Modular component-based structure

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── services/
│       │   ├── auth.service.js
│       │   ├── creditcard.service.js
│       │   ├── transaction.service.js
│       │   └── analytics.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   ├── views/
│       │   │   └── dashboard.html
│       │   └── directives/
│       │       ├── kpi-card.directive.js
│       │       └── creditcard-summary.directive.js
│       ├── transactions/
│       │   ├── transactions.module.js
│       │   ├── transaction.controller.js
│       │   └── views/
│       │       └── transaction-list.html
│       ├── analytics/
│       │   ├── analytics.module.js
│       │   ├── analytics.controller.js
│       │   ├── views/
│       │   │   └── analytics.html
│       │   └── directives/
│       │       ├── category-chart.directive.js
│       │       ├── trend-chart.directive.js
│       │       └── card-spend-chart.directive.js
│       └── styles/
│           └── app.css
```

## Installation & Setup

1. Clone the repository
```bash
git clone <repository-url>
cd APB_Demo
```

2. Checkout the feature branch
```bash
git checkout CreditCardNew20261210130403
```

3. Serve the application using a local web server
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js http-server
npx http-server -p 8000
```

4. Open your browser and navigate to:
```
http://localhost:8000
```

## Usage

### Navigation
- **Dashboard**: View KPIs and credit card portfolio overview
- **Transactions**: Browse and filter transaction history
- **Analytics**: Explore spending insights through interactive charts

### Demo Data
The application includes mock data for demonstration:
- 3 credit cards (Platinum Rewards, Gold Cashback, Travel Elite)
- 15 sample transactions across multiple categories and months
- Pre-calculated KPIs and analytics

## Security Features
- Authentication service with token-based authorization
- HTTP interceptor for secure API calls
- Session storage for authentication tokens

## Responsive Design
- Mobile-first approach
- Bootstrap grid system for responsive layouts
- Optimized for desktop, tablet, and mobile devices

## Out of Scope
- Real bank integration
- Card payments
- Fund transfers
- Loans
- Payment gateway integration

## Future Enhancements
- Integration with real banking APIs
- Payment processing capabilities
- Budget management features
- Spending alerts and notifications
- Export functionality for reports
- Predictive analytics

## Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License
This project is for demonstration purposes.

## Contact
For questions or support, please contact the development team.

---
**Label**: CreditCardNew20261210130403
**Branch**: CreditCardNew20261210130403