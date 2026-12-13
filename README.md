# Credit Card Analysis Dashboard

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS 1.7.9 that enables users to monitor multiple credit cards, spending, transactions, and financial insights from a single interface.

## Business Objectives
- Provide a consolidated view of all credit cards
- Improve visibility into monthly spending and outstanding balances
- Identify category-wise spending patterns

## Core Features

### Dashboard KPIs
- Monthly Spend
- Total Credit Limit
- Available Credit
- Outstanding Amount
- Real-time data refresh (every 30 seconds)

### Multiple Credit Card Management
- View all registered credit cards
- Individual card detail views
- Card-wise balance tracking
- Credit utilization percentage
- Card comparison capabilities

### Spending Analytics
- Interactive visualizations (Pie charts, Line charts)
- Category-wise spending breakdown:
  - Food & Dining
  - Fuel
  - Shopping
  - Travel
  - Entertainment
  - Utilities
  - Healthcare
  - Education
  - Miscellaneous
- Monthly spend trend analysis
- Historical spending pattern analysis (12 months)

### Transaction Management
- Complete transaction history
- Filter by category
- Sort by date, merchant, or amount
- Transaction categorization
- Monthly spend trend visualization

## Technology Stack
- **Frontend Framework:** AngularJS 1.7.9
- **UI Framework:** Bootstrap 3.4.1
- **Routing:** Angular UI Router 1.0.30
- **Charts:** Chart.js 2.9.4
- **Architecture:** Component-based modular design

## Project Structure
```
├── index.html                          # Main entry point
├── src/
│   └── app/
│       ├── app.module.js              # Root module
│       ├── app.config.js              # Routing and configuration
│       ├── styles/
│       │   └── app.css                # Global styles
│       ├── services/
│       │   ├── auth.service.js
│       │   ├── credit-card-data-source.service.js
│       │   ├── transaction-data.service.js
│       │   ├── kpi-aggregation.service.js
│       │   ├── calculation-engine.service.js
│       │   ├── card-repository.service.js
│       │   ├── transaction-history.service.js
│       │   ├── analytics-engine.service.js
│       │   ├── trend-analysis.service.js
│       │   ├── data-aggregation.service.js
│       │   ├── kpi-calculator.service.js
│       │   ├── data-refresh.service.js
│       │   └── categorization.factory.js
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

## Installation & Setup

### Prerequisites
- Web server (Apache, Nginx, or any HTTP server)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Running the Application

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261213172604
```

2. Serve the application using any web server:

**Using Python:**
```bash
python -m http.server 8000
```

**Using Node.js (http-server):**
```bash
npx http-server -p 8000
```

3. Open your browser and navigate to:
```
http://localhost:8000
```

## Features in Detail

### Dashboard
- **URL:** `#/dashboard`
- Displays consolidated KPIs across all credit cards
- Real-time data refresh every 30 seconds
- Responsive layout for mobile, tablet, and desktop

### My Cards
- **URL:** `#/cards`
- Lists all registered credit cards
- Shows credit limit, available credit, balance, and utilization
- Click on any card to view detailed information

### Card Details
- **URL:** `#/cards/:cardId`
- Detailed view of individual card
- Card-specific spending metrics
- Monthly and yearly spend tracking
- Top spending category

### Analytics
- **URL:** `#/analytics`
- Interactive pie chart for category-wise spending
- Line chart for monthly spend trends
- Detailed category breakdown table
- Percentage distribution of spending

### Transactions
- **URL:** `#/transactions`
- Complete transaction history
- Filter by category
- Sort by date, merchant, or amount
- Color-coded category badges

## Data Model

### Credit Card
```javascript
{
  cardId: 'CC001',
  cardNumber: '****1234',
  cardType: 'Visa Platinum',
  cardHolderName: 'John Doe',
  expiryDate: '12/25',
  creditLimit: 50000,
  currentBalance: 15000,
  availableCredit: 35000,
  outstandingAmount: 15000,
  isActive: true
}
```

### Transaction
```javascript
{
  transactionId: 'TXN00001',
  cardId: 'CC001',
  amount: 1500,
  date: '2024-12-01',
  merchantName: 'Amazon',
  category: 'Shopping',
  description: 'Shopping purchase at Amazon'
}
```

## Mock Data
The application uses mock data for demonstration purposes:
- 3 sample credit cards
- 100 randomly generated transactions
- 9 spending categories
- 12 months of historical data

## Non-Functional Requirements

### Performance
- Dashboard load time: < 2 seconds
- KPI rendering: Optimized for quick display
- Chart rendering: Efficient even with large datasets
- Data refresh: Every 30 seconds without page reload

### Responsiveness
- Mobile-first design
- Responsive across desktop, tablet, and mobile devices
- Adaptive layouts using Bootstrap grid system

### Security
- Authentication token management
- Session validation
- Masked card numbers (showing only last 4 digits)
- Secure data handling

### Browser Compatibility
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## API Integration Points

The application is designed to integrate with the following API endpoints (currently using mock data):

- `GET /api/v1/cards` - Fetch all credit cards
- `GET /api/v1/cards/:cardId` - Fetch card details
- `GET /api/v1/transactions` - Fetch transactions
- `GET /api/v1/analytics/spending` - Fetch spending analytics

## Future Enhancements

### Phase 2 (Out of Current Scope)
- Real bank integration
- Card payment functionality
- Fund transfers
- Loan management
- Payment gateway integration
- Budget setting and alerts
- Export functionality (PDF, CSV)
- Predictive analytics
- Multi-currency support

## Testing

### Manual Testing Checklist
- [ ] Dashboard loads and displays all KPIs
- [ ] Real-time data refresh works
- [ ] All credit cards are displayed
- [ ] Card details page shows correct information
- [ ] Analytics charts render correctly
- [ ] Category breakdown is accurate
- [ ] Transaction filtering works
- [ ] Transaction sorting works
- [ ] Responsive layout on mobile devices
- [ ] Responsive layout on tablet devices
- [ ] Navigation between pages works

## Troubleshooting

### Common Issues

**Issue:** Charts not displaying
- **Solution:** Ensure Chart.js is loaded correctly from CDN

**Issue:** Routing not working
- **Solution:** Ensure Angular UI Router is loaded and configured

**Issue:** Data not refreshing
- **Solution:** Check browser console for errors, verify DataRefreshService

## Contributing

This project follows enterprise security and GitHub API integration best practices. All contributions must:
- Follow the established code structure
- Include proper error handling
- Maintain responsive design principles
- Pass security validation
- Include appropriate documentation

## License
This project is part of the AAVA Demo organization.

## Support
For issues or questions, please contact the DevOps Integration team.

---

**Project Label:** PERFTEST20261213172604  
**Branch:** PERFTEST20261213172604  
**Repository:** APB_Demo  
**Organization:** AAVA-Demo
