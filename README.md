# Credit Card Dashboard - AngularJS Application

## Overview
This application implements a comprehensive credit card management dashboard with KPI tracking, transaction management, analytics, and spending insights.

## Features
- Dashboard with KPI metrics (Monthly Spend, Credit Limit, Available Credit, Outstanding Amount)
- KPI Overview with real-time refresh
- Transaction History with search, filter, and pagination
- Multiple Credit Card Management with card selection and comparison
- Spending Analytics with category-wise and monthly trend visualizations
- Spending Insights with interactive charts and drill-down capabilities

## Technology Stack
- AngularJS 1.7.9
- Bootstrap 3.4.1
- Chart.js 2.9.4
- Angular UI Bootstrap 2.5.0

## Setup
1. Clone the repository
2. Open index.html in a browser or use VS Code Live Server
3. Navigate through the application using the top navigation menu

## Architecture
- Modular AngularJS architecture with feature-based modules
- Shared services in src/app/services/
- Module-specific components under src/app/<module-name>/
- Responsive design with Bootstrap
- Mock data for development and testing

## Implementation Notes
- All paths follow the src/app/ prefix convention
- Shared services are located in src/app/services/
- Real-time KPI refresh every 60 seconds
- Client-side pagination with default page size of 50
- Interactive charts with drill-down capabilities
- Responsive layout for mobile, tablet, and desktop

## Branch
PERFTEST20261213172703