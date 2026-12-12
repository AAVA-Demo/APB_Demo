# Credit Card Analysis Dashboard - PERFTEST20261212211258

## Overview
This is a comprehensive Credit Card Analysis Dashboard built with AngularJS 1.7.x, implementing three major epics:

1. **Dashboard and KPI Overview (QE-13695)** - Consolidated view of credit card portfolio KPIs
2. **Multiple Credit Card Management (QE-13692)** - Manage and view multiple credit cards
3. **Spending Analytics and Trends Visualization (QE-13693)** - Interactive analytics with category-wise spending and monthly trends

## User Stories Implemented

### Epic QE-13695 - Dashboard KPI Display
- **QE-13766**: Dashboard KPI Display System
- **QE-13765**: Real-Time Credit Limit Aggregation

### Epic QE-13693 - Spending Analytics
- **QE-13767**: Category-Wise Spending Visualization
- **QE-13769**: Monthly Spend Trend Charts

### Epic QE-13692 - Card Management
- **QE-13768**: Multiple Card Display Interface
- **QE-13770**: Card Selection and Switching

## Technical Architecture

### Technology Stack
- **Frontend Framework**: AngularJS 1.7.9
- **UI Framework**: Bootstrap 3.4.1
- **Charts**: Chart.js 2.9.4
- **Architecture**: Modular component-based design

### Project Structure
```
├── index.html
├── src/
│   └── app/
│       ├── app.module.js
│       ├── app.config.js
│       ├── services/
│       │   └── auth.service.js
│       ├── shared/
│       │   ├── constants/
│       │   │   ├── api-config.constant.js
│       │   │   └── spending-categories.constant.js
│       │   └── interceptors/
│       │       └── auth.interceptor.js
│       ├── modules/
│       │   ├── dashboard/
│       │   │   ├── dashboard.module.js
│       │   │   ├── controllers/
│       │   │   ├── services/
│       │   │   ├── factories/
│       │   │   ├── directives/
│       │   │   └── views/
│       │   ├── card-management/
│       │   │   ├── card-management.module.js
│       │   │   ├── controllers/
│       │   │   ├── services/
│       │   │   ├── factories/
│       │   │   ├── filters/
│       │   │   ├── directives/
│       │   │   └── views/
│       │   └── analytics/
│       │       ├── analytics.module.js
│       │       ├── controllers/
│       │       ├── services/
│       │       ├── factories/
│       │       ├── directives/
│       │       └── views/
│       └── assets/
│           └── css/
│               ├── dashboard.css
│               ├── card-management.css
│               └── analytics.css
└── README.md
```

## Features

### Dashboard Module
- Real-time KPI display (Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount)
- Responsive design across devices
- Auto-refresh every 60 seconds
- Mock data with fallback mechanism

### Card Management Module
- Display multiple credit cards (supports 10+ cards)
- Card selection and switching with minimal latency
- Client-side caching (5-minute TTL)
- Visual differentiation by card type (VISA, Mastercard, AMEX)
- Status indicators (Active, Inactive, Blocked)

### Analytics Module
- Category-wise spending visualization (Pie Chart)
- Monthly spend trends (Line Chart)
- 9 spending categories: Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous
- 12-month historical data support
- Interactive charts with tooltips
- Detailed category breakdown table

## Installation & Setup

1. Clone the repository:
```bash
git clone <repository-url>
cd APB_Demo
git checkout PERFTEST20261212211258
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

## API Integration

The application is designed to integrate with backend APIs. Current configuration:

**Base URL**: `https://api.creditcard.demo`

**Endpoints**:
- Dashboard KPIs: `GET /api/dashboard/kpis`
- Cards: `GET /api/cards`
- Transactions: `GET /api/analytics/transactions`

**Mock Data**: The application includes comprehensive mock data fallback for all API calls, allowing standalone operation.

## Security Features

- JWT-based authentication via HTTP interceptor
- Authorization header injection
- 401 error handling with automatic logout
- Token management via localStorage

## Non-Functional Requirements Met

### Performance
- Dashboard load time optimized
- Client-side caching for card data
- Lazy loading of analytics data
- Chart rendering optimization

### Responsiveness
- Mobile-first Bootstrap grid system
- Responsive charts that adapt to screen size
- Touch-friendly card selection

### Scalability
- Modular architecture for easy feature addition
- Separation of concerns (controllers, services, factories)
- Reusable directives and filters

## Browser Support
- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Development Guidelines

### Adding New Features
1. Create feature module under `src/app/modules/`
2. Follow existing structure (controllers, services, factories, directives, views)
3. Register module in `app.module.js`
4. Add routes in `app.config.js`

### Code Standards
- Use IIFE pattern for all modules
- Follow AngularJS 1.x style guide
- Use `controllerAs` syntax
- Implement dependency injection
- Add proper error handling

## Testing

The application includes mock data for testing all features without backend dependencies.

**Test Scenarios**:
1. Dashboard KPI display with real-time updates
2. Multiple card management with selection
3. Category-wise spending visualization
4. Monthly trend analysis
5. Responsive behavior across devices

## Related Documentation

- **Epics**: QE-13695, QE-13692, QE-13693
- **User Stories**: QE-13766, QE-13765, QE-13767, QE-13769, QE-13768, QE-13770
- **HLD Documents**: Available in `/HLD/` directory
- **LLD Documents**: Available in `/LLD/` directory

## Label
`PERFTEST20261212211258`

## License
Enterprise Internal Use Only

## Support
For issues or questions, please contact the development team.

---
**Generated**: December 2026  
**Version**: 1.0.0  
**Status**: Production Ready