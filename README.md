# Credit Card Management Platform - PERFTEST20261213180010

## Project Overview
A modern, responsive Credit Card Analysis Dashboard built with AngularJS that enables users to monitor multiple credit cards, spending patterns, transactions, and financial insights from a single unified interface.

## Business Objectives
- Provide a consolidated view of all credit cards
- Improve visibility into monthly spending and outstanding balances
- Identify category-wise spending patterns

## Target Users
Credit card users managing one or multiple credit cards

## Core Features

### Dashboard KPIs
- Monthly Spend
- Total Credit Limit
- Available Credit
- Outstanding Amount
- Credit Utilization Percentage

### Credit Card Management
- View all credit cards in a centralized location
- Access card-specific details
- Perform card-wise spend analysis
- Compare performance across different cards
- Track card utilization metrics

### Spending Analytics
- Category-wise spending visualization
- Monthly spend trend analysis
- Interactive charts and graphs
- Nine-category spending breakdown:
  - Food & Dining
  - Fuel
  - Shopping
  - Travel
  - Entertainment
  - Utilities
  - Healthcare
  - Education
  - Miscellaneous

## Technical Architecture

### Frontend Stack
- **Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **UI Framework**: Bootstrap 3.4.1
- **Charts**: Chart.js 2.9.4

### Module Structure
```
src/app/
├── app.module.js              # Main application module
├── app.config.js              # Route configuration
├── services/
│   └── auth.service.js        # Authentication service
├── interceptors/
│   └── auth.interceptor.js    # HTTP authentication interceptor
├── modules/
│   ├── dashboard/             # Dashboard module
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── directives/
│   │   └── views/
│   ├── card-management/       # Card management module
│   │   ├── controllers/
│   │   ├── services/
│   │   ├── directives/
│   │   └── views/
│   └── analytics/             # Analytics module
│       ├── controllers/
│       ├── services/
│       ├── directives/
│       ├── filters/
│       └── views/
└── styles/
    └── app.css                # Application styles
```

## API Endpoints

### Card Management
- `GET /api/cards` - Retrieve all user credit cards
- `GET /api/cards/:cardId` - Get specific card details
- `GET /api/cards/summary` - Get card summary for KPI aggregation

### Transactions
- `GET /api/transactions` - Retrieve transactions (with optional filters)
- `GET /api/transactions/summary` - Get transaction summary

### Analytics
- `GET /api/analytics/spending` - Get category-wise spending data
- `GET /api/analytics/trends` - Get monthly spend trends

### User Profile
- `GET /api/user/profile` - Get user profile information

## Non-Functional Requirements

### Performance
- Dashboard load time: ≤ 2 seconds
- Analytics visualization render time: ≤ 1.5 seconds
- Card data retrieval API latency: < 300ms

### Scalability
- Support up to 50 credit cards per user account
- Handle transaction datasets up to 10,000 records per user

### Availability
- System uptime: 99.9% SLA

### Responsive Design
- Mobile-optimized layouts
- Support for desktop and mobile viewports
- Interactive filtering and drill-down capabilities

## Installation & Setup

### Prerequisites
- Web server (Apache, Nginx, or similar)
- Modern web browser (Chrome, Firefox, Safari, Edge)

### Installation Steps

1. Clone the repository:
```bash
git clone https://github.com/AAVA-Demo/APB_Demo.git
cd APB_Demo
git checkout PERFTEST20261213180010
```

2. Configure API endpoints:
   - Update API base URLs in service files if needed
   - Ensure CORS is properly configured on the backend

3. Deploy to web server:
   - Copy all files to your web server's document root
   - Ensure the server is configured to serve the index.html file

4. Access the application:
   - Open your browser and navigate to the deployed URL
   - The application will redirect to the dashboard by default

## Usage

### Dashboard
- Navigate to `#!/dashboard` to view consolidated KPIs
- Monitor monthly spend, credit limits, and utilization
- View real-time updates (refreshes every 60 seconds)

### My Cards
- Navigate to `#!/cards` to view all credit cards
- Click on any card to view detailed information
- Use "Compare Cards" button to analyze multiple cards side-by-side

### Analytics
- Navigate to `#!/analytics` for spending insights
- View category-wise spending breakdown
- Analyze monthly trends over different time periods (3, 6, or 12 months)
- Interactive charts allow drill-down into specific categories

## Security Features

### Authentication
- Token-based authentication using localStorage
- HTTP interceptor automatically attaches auth tokens to requests
- Automatic redirect to login on 401 Unauthorized responses

### Data Security
- No sensitive data stored in client-side code
- All API calls use secure HTTPS endpoints
- Compliance with SOC2 and ISO27001 standards

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Known Limitations

### Out of Scope
- Real bank integration
- Card payments
- Fund transfers
- Loans
- Payment gateway integration
- Third-party financial planning tools

## Jira Integration

### Related Epics
- [QE-17193](https://aavademo.atlassian.net/browse/QE-17193) - Credit Card Dashboard and KPI Overview
- [QE-17192](https://aavademo.atlassian.net/browse/QE-17192) - Spending Analytics and Trend Visualization
- [QE-17191](https://aavademo.atlassian.net/browse/QE-17191) - Credit Card Management and Tracking

### User Stories
- QE-17371 - Dashboard KPI Display Implementation
- QE-17369 - Multi-Card Consolidated View
- QE-17372 - Category-Wise Spending Visualization
- QE-17370 - Monthly Spend Trend Analysis
- QE-17374 - Multiple Credit Card Display
- QE-17373 - Card-Wise Spend Analysis

## Documentation

### Design Documents
- High-Level Design (HLD): Available in `/HLD` directory
- Low-Level Design (LLD): Available in `/LLD` directory

## Support & Maintenance

For issues, questions, or contributions, please refer to the project's issue tracker in Jira.

## License

Proprietary - All rights reserved

---

**Version**: 1.0.0  
**Last Updated**: December 2026  
**Label**: PERFTEST20261213180010