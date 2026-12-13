# Credit Card Analytics Dashboard

## Overview
AngularJS 1.7.x application implementing Credit Card Dashboard, Multiple Card Management, and Spending Analytics features.

## User Stories Implemented
- QE-18374: Dashboard KPIs Display
- QE-18378: Available Credit Calculation
- QE-18376: Multiple Credit Card Display
- QE-18375: Card Selection and Switching
- QE-18377: Category-wise Spending Visualization
- QE-18379: Monthly Spend Trends Analysis

## Running the Application
1. Open `index.html` in VS Code Live Server
2. Navigate to Dashboard, My Cards, or Analytics tabs
3. All features use mock data for demonstration

## Architecture
- AngularJS 1.7.9 with ngRoute
- Chart.js 2.9.4 for visualizations
- Bootstrap 3.4.1 for responsive UI
- MVC pattern with services, factories, controllers, and directives

## File Structure
- `src/app/dashboard/` - Dashboard module (QE-18170)
- `src/app/card-management/` - Card management module (QE-18171)
- `src/app/analytics/` - Analytics module (QE-18172)
- `src/app/services/` - Shared services and factories
- `src/app/directives/` - Reusable UI components

## Features
- Real-time KPI dashboard with auto-refresh
- Multiple credit card display and selection
- Interactive spending analytics with category breakdown
- Monthly trend visualization
- Date range filtering
- Responsive design across devices