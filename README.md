# Credit Card Dashboard - AngularJS Application

## Overview
This application implements a comprehensive credit card management system with dashboard KPIs, card management, and spending analytics features.

## User Stories Implemented

### Epic QE-17003: Credit Card Dashboard and KPI Management
- **QE-17130**: Dashboard KPIs Display - View consolidated KPIs including monthly spend, total credit limit, available credit, and outstanding amounts
- **QE-17132**: Multi-card Consolidated View - Real-time consolidated view of all credit cards with refresh capability

### Epic QE-17004: Credit Card Management and Tracking
- **QE-17134**: Multiple Credit Card Display - View all credit cards in a consolidated interface
- **QE-17135**: Card-wise Spend Analysis - View detailed spending analysis for individual cards

### Epic QE-17005: Spending Analytics and Insights
- **QE-17133**: Category-wise Spending Visualization - Interactive charts displaying spending across 9 categories
- **QE-17131**: Monthly Spend Trends Analysis - Time-based chart comparing spending across months

## Architecture

### Technology Stack
- AngularJS 1.7.x
- Angular UI Router for state management
- Chart.js for data visualization
- Bootstrap 3.4.1 for responsive UI
- Express.js mock API server

### Folder Structure
```
/
├── index.html
├── src/app/
│   ├── app.module.js
│   ├── modules/
│   │   ├── dashboard/
│   │   │   ├── dashboard.module.js
│   │   │   ├── dashboard.controller.js
│   │   │   └── dashboard.html
│   │   ├── card-management/
│   │   │   ├── card-management.module.js
│   │   │   ├── card-management.controller.js
│   │   │   ├── card-list.html
│   │   │   └── card-detail.html
│   │   └── analytics/
│   │       ├── analytics.module.js
│   │       ├── analytics.controller.js
│   │       └── analytics.html
│   ├── services/
│   │   ├── auth.service.js
│   │   ├── kpi-aggregation.service.js
│   │   ├── transaction.service.js
│   │   ├── card.service.js
│   │   ├── transaction-analysis.service.js
│   │   ├── analytics.service.js
│   │   └── categorization.service.js
│   ├── factories/
│   │   └── credit-card-data.factory.js
│   └── directives/
│       └── chart.directive.js
├── mock-api-server.js
├── package.json
└── README.md
```

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- npm
- VS Code with Live Server extension

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the mock API server:
```bash
npm start
```
The API server will run on http://localhost:3000

3. Open index.html with VS Code Live Server (right-click → Open with Live Server)

### Mock API Endpoints

- `GET /api/cards` - Retrieve all credit cards
- `GET /api/cards/:cardId` - Retrieve specific card details
- `GET /api/cards/:cardId/analysis` - Retrieve card spending analysis
- `GET /api/transactions` - Retrieve all transactions (supports ?month= and ?period= query params)

## Features

### Dashboard (QE-17130, QE-17132)
- Displays 4 KPI cards: Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount
- Auto-refresh every 5 minutes
- Manual refresh button
- Responsive layout (Bootstrap grid)
- Last updated timestamp

### Card Management (QE-17134, QE-17135)
- List view of all credit cards with key details
- Click-through to detailed card view
- Card-specific spending analysis
- Category breakdown for individual cards
- Masked card numbers for security
- Status indicators (Active/Inactive)

### Analytics (QE-17133, QE-17131)
- Interactive pie chart for category-wise spending
- Line chart for monthly spend trends
- 9 spending categories: Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous
- 12 months of historical data
- Detailed category breakdown table
- Automatic transaction categorization

## Implementation Highlights

### NFR Compliance
- **Performance**: Caching strategy for <500ms response times, chart rendering <2 seconds
- **Responsiveness**: Bootstrap grid system (col-md-3, col-sm-6) for all device types
- **Scalability**: Supports up to 10 cards per user
- **Security**: Token-based authentication, HTTP interceptor, masked card numbers

### Design Patterns
- Dependency Injection for all services and controllers
- Promise-based async operations using $q
- HTTP interceptor for centralized auth and error handling
- $cacheFactory for optimized data retrieval
- Rule-based transaction categorization

## Testing

### Manual Testing Scenarios

1. **Dashboard KPIs (QE-17130)**
   - Navigate to dashboard
   - Verify all 4 KPIs display correctly
   - Click refresh button
   - Verify last updated timestamp changes

2. **Multi-card View (QE-17132)**
   - Verify dashboard shows consolidated data from all 3 mock cards
   - Check responsive layout on different screen sizes

3. **Card List (QE-17134)**
   - Navigate to My Cards
   - Verify all 3 cards display with correct details
   - Check card number masking
   - Verify status badges

4. **Card Details (QE-17135)**
   - Click on any card from the list
   - Verify detailed card information displays
   - Check spending analysis section
   - Verify category breakdown

5. **Category Visualization (QE-17133)**
   - Navigate to Analytics
   - Verify pie chart renders with all 9 categories
   - Check category breakdown table
   - Verify percentages sum to 100%

6. **Monthly Trends (QE-17131)**
   - On Analytics page, verify line chart displays
   - Check x-axis shows months in chronological order
   - Verify trend data is accurate

## Browser Compatibility
- Chrome (recommended)
- Firefox
- Safari
- Edge

## Known Limitations
- Mock data only (no real bank integration)
- No payment processing
- No user authentication UI (token-based auth assumed)
- Limited to 10 cards per user
- 12 months historical data maximum

## Future Enhancements
- Real-time notifications
- Budget alerts
- Predictive analytics
- Export functionality
- Mobile app
