# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS 1.7.x that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Features
- **Dashboard KPIs**: Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount
- **Multiple Credit Card Management**: View and manage multiple credit cards
- **Spending Analytics**: Category-wise spending visualization (Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous)
- **Transaction Management**: View transaction history with filtering and sorting
- **Monthly Spend Trends**: Visualize spending patterns over time
- **Responsive Design**: Works on desktop, tablet, and mobile devices

## Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **Routing**: Angular UI Router 1.0.30
- **Charts**: Chart.js 2.9.4
- **CSS Framework**: Bootstrap 3.4.1
- **Architecture**: Modular component-based architecture

## Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── services/
│       │   ├── auth.service.js
│       │   ├── credit-card-repository.service.js
│       │   ├── transaction.service.js
│       │   ├── kpi-calculator.service.js
│       │   ├── analytics-engine.service.js
│       │   ├── category.factory.js
│       │   ├── data-aggregation.service.js
│       │   └── trend-analysis.service.js
│       ├── dashboard/
│       │   ├── dashboard.module.js
│       │   ├── dashboard.controller.js
│       │   └── dashboard.html
│       ├── card-management/
│       │   ├── card-management.module.js
│       │   ├── card-management.controller.js
│       │   ├── card-management.html
│       │   └── card-detail.html
│       ├── analytics/
│       │   ├── analytics.module.js
│       │   ├── analytics.controller.js
│       │   └── analytics.html
│       ├── transactions/
│       │   ├── transaction.module.js
│       │   ├── transaction.controller.js
│       │   └── transaction.html
│       └── directives/
│           └── chart.directive.js
```

## Installation

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261213172604
```

2. Open `index.html` in a web browser or serve via a local web server:
```bash
python -m http.server 8000
# or
npx http-server
```

3. Navigate to `http://localhost:8000` in your browser

## Usage

### Dashboard
- View consolidated KPIs for all credit cards
- Monitor monthly spend, credit limits, available credit, and outstanding amounts

### My Cards
- View all registered credit cards
- Click on a card to see detailed information
- Track card-wise spending metrics

### Analytics
- Visualize category-wise spending with interactive pie charts
- Analyze monthly spending trends with line charts
- Identify spending patterns across nine categories

### Transactions
- View complete transaction history
- Filter transactions by category
- Sort transactions by date, merchant, category, or amount

## Mock Data
The application uses mock data for demonstration purposes:
- 3 sample credit cards (Visa, MasterCard, Amex)
- 12 sample transactions across different categories
- Simulated API latency for realistic user experience

## Security Features
- Mock authentication service with token-based session management
- Card numbers are masked for security (****XXXX format)
- No real banking integration (by design)

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Notes
- All services use Angular promises ($q)
- Mock data simulates API latency (200-300ms)
- Responsive design with Bootstrap grid system
- Modular architecture for easy maintenance and testing

## Out of Scope
- Real bank integration
- Card payments
- Fund transfers
- Loans
- Payment gateway integration

## Label
**PERFTEST20261213172604**

## Contributing
This is a demonstration project. For production use, integrate with real banking APIs and implement proper security measures.

## License
MIT License - See LICENSE file for details