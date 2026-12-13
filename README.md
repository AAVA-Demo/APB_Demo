# Credit Card Dashboard Application

## Overview
AngularJS 1.7.x application implementing Credit Card Dashboard, Card Management, and Spending Analytics.

## Features
- **Dashboard KPI Overview**: Monthly spend, credit limit, available credit, outstanding amount
- **Multiple Card Management**: View and compare up to 20 credit cards
- **Spending Analytics**: Category-wise, monthly trend, and card-wise spending visualizations

## Setup
1. Clone repository
2. Open `index.html` in VS Code Live Server
3. Navigate to http://localhost:5500

## Architecture
- **Framework**: AngularJS 1.7.9
- **Routing**: ngRoute
- **Charts**: Chart.js 3.9.1
- **UI**: Bootstrap 3.4.1

## Modules
- `app.dashboard`: Dashboard KPI display with real-time refresh
- `app.cardManagement`: Multi-card management and monitoring
- `app.analytics`: Interactive spending analytics with charts

## User Stories Implemented
- QE-15487: Consolidated Dashboard KPI Display
- QE-15486: Responsive Multi-Device Dashboard Access
- QE-15488: Multiple Credit Card Display
- QE-15485: Card Comparison and Selection
- QE-15490: Category-wise Spending Visualization
- QE-15489: Monthly Spend Trend Analysis

## NFR Compliance
- Dashboard loads within 2 seconds
- Supports 10-20 cards per user
- Card data retrieval within 1 second per card
- Analytics renders within 3 seconds
- Processes up to 10,000 transactions
- Fully responsive across desktop, tablet, mobile

## Branch
PERFTEST20261213152859