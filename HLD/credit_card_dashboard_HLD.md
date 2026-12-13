# Credit Card Dashboard HLD

## Architecture Narrative

The **Credit Card Dashboard** module provides a consolidated, responsive web interface for credit card users to monitor multiple cards, spending, transactions, and analytics from a single screen. The architecture is organized into distinct presentation, domain/service, and data layers, with supporting infrastructure for authentication, authorization, logging, and error handling.

At the front end, a responsive **Dashboard UI** renders KPI tiles (Monthly Spend, Total Credit Limit, Available Credit, Outstanding Amount), per-card views, and interactive charts (monthly trends, card-wise analysis, category-wise spending). It communicates with backend APIs over HTTPS, using JSON payloads tailored to dashboard views. The UI framework supports adaptive layouts for desktop, tablet, and mobile, and includes visualization components optimized for performance on lower-powered devices.

The backend exposes an **API Gateway / Aggregation Layer** that acts as the single entry point for the dashboard client. It provides RESTful endpoints for dashboard initialization, card management, transaction retrieval, and analytics. This layer orchestrates calls to underlying domain services, enforces authentication and authorization, and applies business rules related to consolidation (e.g., aggregated monthly spend and outstanding balances across all cards). It also normalizes error responses and provides a consistent contract to the UI.

Core domain logic is encapsulated in three primary services:

- The **Dashboard Service** coordinates data from Cards and Transactions services to build consolidated and per-card views. It applies aggregation rules for KPIs (FS-001, FS-003–FS-006, FS-015, FS-016), manages dashboard layout metadata, and provides specialized endpoints for multi-card overview and analytics sections.
- The **Cards Service** manages credit card profiles and attributes (credit limit, available credit, outstanding amount). It supports CRUD operations for cards, validates card data according to defined rules, and exposes per-card metrics used both in detailed card views and consolidated KPIs (FS-002, FS-011, FS-013).
- The **Transactions & Analytics Service** manages transaction records and analytical computations. It stores transaction history, enforces category classification rules (BR-001, BR-002), and computes trends, card-wise spending, and category-wise patterns used in dashboard visualizations (FS-007–FS-009, FS-012, FS-014).

A **Local Data Store** (e.g., relational database with normalized schemas) persists users, card profiles, and transactions. There is no real bank or payment gateway integration; all card and transaction data are managed within the application’s own data scope (TN-003, TN-005). The data model supports locally stored card attributes and transaction history, with fields for category, card linkage, amounts, dates, and derived balances.

Supporting infrastructure components include an **Authentication & Session Management** module that ensures each user’s data is isolated, and a **Logging & Monitoring** component that tracks API calls, data updates, and analytics computations for observability. A **Configuration & Rules Engine** (or configuration layer) centralizes parameterization of aggregation rules (e.g., definition of "monthly" period, handling of missing limits or balances) and category mappings, reducing risk of divergence among services.

All components are designed with clear boundaries: UI is purely presentational and does not implement business rules; the API gateway coordinates and secures requests; domain services encapsulate business logic; and the data store persists the state. Cross-cutting concerns—authentication, authorization, logging, error handling, and security controls for card data—are consistently applied across the API gateway and domain services. The result is a flexible, scalable architecture that can evolve to include real bank integrations later if desired, while currently operating purely on internally managed card and transaction data.

---

## Components

| Name | Responsibility | Implements |
|------|----------------|------------|
| Dashboard_UI | Render responsive web dashboard with KPIs, multi-card overview, and analytics visualizations; orchestrate navigation to cards and transactions views; present empty and partial data states. | FS-001, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-010, FS-013, FS-015, FS-016 |
| API_Gateway_And_Aggregation_Layer | Expose REST APIs to the UI; route and orchestrate requests to domain services; enforce authentication and authorization; normalize responses and errors; provide consolidated endpoints for dashboard initialization and KPI retrieval. | FS-001, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-010, FS-015, FS-016 |
| Dashboard_Service | Build consolidated dashboard views from Cards and Transactions data; compute aggregated KPIs (monthly spend, total credit limit, available credit, outstanding amount) across cards; support multi-card single-screen overview and per-card metrics alignment. | FS-001, FS-003, FS-004, FS-005, FS-006, FS-010, FS-013, FS-015, FS-016 |
| Cards_Service | Manage credit card profiles and attributes (limit, available credit, outstanding amount); provide card list and detail views; support adding and updating cards; supply per-card metrics for KPIs and analytics. | FS-002, FS-004, FS-005, FS-006, FS-011, FS-013, FS-015 |
| Transactions_And_Analytics_Service | Persist and retrieve transaction records; enforce category classification rules; compute monthly spending, trends, card-wise spend, and category-wise spending analytics; provide data for dashboard visualizations and per-card monthly spending. | FS-003, FS-007, FS-008, FS-009, FS-012, FS-013, FS-014, FS-016 |
| User_And_Session_Management | Authenticate users, manage sessions, and enforce user-level data isolation; provide identity context to API gateway and services so that cards and transactions are scoped per user. | FS-001, FS-002, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-010, FS-011, FS-012, FS-013, FS-014, FS-015, FS-016 |
| Configuration_And_Rules_Engine | Centralize business rules and configuration for KPI aggregation, time boundaries for "monthly" period, handling of missing data, category mappings, and thresholds; expose these rules to Dashboard, Cards, and Transactions services. | FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-013, FS-014, FS-015, FS-016 |
| Local_Data_Store | Persist user profiles, card records, transaction history, and derived metrics; support query patterns for dashboard, cards, transactions, and analytics views; ensure data integrity for card and transaction relationships. | FS-001, FS-002, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-010, FS-011, FS-012, FS-013, FS-014, FS-015, FS-016 |

---

## Component-to-Functional Spec Mapping

### Dashboard_UI
- FS-001 – View consolidated dashboard of all user credit cards: Renders consolidated dashboard view with cards and KPIs based on data from Dashboard_Service via API_Gateway.
- FS-003 – Display Monthly Spend KPI on the dashboard: Displays Monthly Spend tile prominently.
- FS-004 – Display Total Credit Limit KPI on the dashboard: Renders Total Credit Limit tile.
- FS-005 – Display Available Credit KPI on the dashboard: Renders Available Credit tile.
- FS-006 – Display Outstanding Amount KPI on the dashboard: Renders Outstanding Amount tile.
- FS-007 – View Monthly Spend Trend visualizations: Provides dedicated section and charts to visualize monthly spend trend.
- FS-008 – View Card-wise Spend Analysis visualizations: Displays card-wise spend comparison charts.
- FS-009 – View interactive visualizations for category-wise spending: Presents interactive charts (e.g., pie/bar) for category-wise spending.
- FS-010 – Access primary Dashboard module: Implements primary dashboard screen and navigation entry point.
- FS-013 – View per-card monthly spending, credit limit, available credit, and outstanding balance: Provides per-card detail views showing these metrics.
- FS-015 – Display KPIs for multiple credit cards on a single screen without separate navigation per card: Layout supports multi-card KPIs on one screen with scrolling/pagination when needed.
- FS-016 – Provide visualizations that enable monitoring of spending and financial insights from a single interface: Hosts all visualizations and interactions in a single UI interface.

### API_Gateway_And_Aggregation_Layer
- FS-001 – View consolidated dashboard: Offers /dashboard endpoint to retrieve consolidated dashboard payload (cards, KPIs, analytics summaries).
- FS-003–FS-006 – KPI endpoints: Provides endpoints to fetch Monthly Spend, Total Credit Limit, Available Credit, and Outstanding Amount (either individually or as part of dashboard payload).
- FS-007–FS-009 – Analytics endpoints: Exposes endpoints to retrieve monthly spend trend, card-wise analysis, and category-wise spending data series.
- FS-010 – Access primary Dashboard module: Routes initial dashboard load requests and coordinates data fetching.
- FS-015 – Multi-card KPIs: Aggregates per-card metrics returned from Dashboard_Service into a single contract for UI.
- FS-016 – Visualizations and insights: Provides unified APIs to supply visualization data for trends, card-wise, and category-wise analytics.

### Dashboard_Service
- FS-001 – Consolidated dashboard: Orchestrates retrieval of card list and transaction summaries; composes consolidated view model for dashboard.
- FS-003 – Monthly Spend KPI: Aggregates transaction amounts across cards for the defined monthly period according to Configuration_And_Rules_Engine.
- FS-004 – Total Credit Limit KPI: Sums credit limits across user’s cards, handling missing limits per business rules.
- FS-005 – Available Credit KPI: Aggregates available credit across cards, with fallback for incomplete card data.
- FS-006 – Outstanding Amount KPI: Aggregates outstanding balances across cards, handling missing or inconsistent balances per rules.
- FS-010 – Primary Dashboard module initialization: Coordinates loading of KPI tiles, card list, and analytics stubs on dashboard entry.
- FS-013 – Per-card metrics alignment: Ensures per-card metrics used in detailed views are consistent with aggregated dashboard KPIs.
- FS-015 – Multi-card KPIs single-screen: Constructs unified payload containing multi-card KPIs and card summaries, respecting screen-capacity layout hints.
- FS-016 – Visualizations integration: Integrates analytics series from Transactions_And_Analytics_Service to ensure visualizations are consistent with KPIs.

### Cards_Service
- FS-002 – Add, view, and manage multiple credit cards in the dashboard: Implements card CRUD (create, read, update) operations, validation, and persistence.
- FS-004 – Total Credit Limit KPI support: Maintains credit limit attribute per card; provides data for aggregation.
- FS-005 – Available Credit KPI support: Maintains or derives available credit per card; provides data to Dashboard_Service.
- FS-006 – Outstanding Amount KPI support: Maintains outstanding balance per card; supplies data for overall outstanding KPI.
- FS-011 – Access and use Cards module: Provides APIs for listing cards, retrieving card details, and updating card attributes.
- FS-013 – Per-card monthly spending, limit, available credit, and outstanding balance: Supplies per-card attributes; coordinates with Transactions_And_Analytics_Service for per-card monthly spend.
- FS-015 – Multi-card KPIs single screen: Supplies card list and attributes required for the multi-card KPI overview.

### Transactions_And_Analytics_Service
- FS-003 – Monthly Spend KPI: Provides transaction data and computations for monthly spend across cards.
- FS-007 – View Monthly Spend Trend visualizations: Calculates historical spending metrics and organizes them into time-series for trend charts.
- FS-008 – View Card-wise Spend Analysis visualizations: Aggregates total spend per card for the selected period.
- FS-009 – View interactive visualizations for category-wise spending: Aggregates transaction amounts per category and supports interactions via structured API responses.
- FS-012 – Access Transactions module: Provides list and detail APIs for transactions, including attributes like date, amount, card, and category.
- FS-013 – Per-card monthly spending, limit, available credit, and outstanding balance: Computes monthly spending per card for defined period.
- FS-014 – Provide analytics to identify category-wise spending patterns: Derives insights (top categories, shares, trends) from categorized transaction data.
- FS-016 – Provide visualizations that enable monitoring of spending and financial insights from a single interface: Supplies all analytical datasets used by dashboard visualizations.

### User_And_Session_Management
- FS-001–FS-016 – Authentication and session preconditions: Ensures that only authenticated users with active sessions can access dashboard, cards, transactions, and analytics capabilities. Provides user context (user ID, linked cards) to API_Gateway_And_Aggregation_Layer and domain services.

### Configuration_And_Rules_Engine
- FS-003 & FS-015 – Monthly Spend aggregation: Defines the canonical aggregation rule for Monthly Spend (e.g., sum of posted transactions for a calendar month) used by Dashboard_Service and Transactions_And_Analytics_Service.
- FS-004–FS-006 – Aggregation and handling of missing values: Defines rules for summing limits, available credit, and outstanding balance across cards, and fallback behavior for missing attributes.
- FS-007–FS-009, FS-014 – Analytics configuration: Specifies time granularity, category mappings, handling of uncategorized transactions (e.g., assign to Miscellaneous), and filter behaviors.
- FS-013 – Per-card KPIs: Ensures consistency between per-card and aggregated KPIs.
- FS-016 – Visualization parameters: Centralizes chart configuration (e.g., default date ranges, thresholds, labeling) used by analytics endpoints.

### Local_Data_Store
- FS-001–FS-002 – Dashboard and Cards data: Stores card portfolio per user, including attributes required for consolidated views.
- FS-003–FS-009 – KPI and analytics data: Persists transaction records and card attributes used for KPI computations and analytics visualizations.
- FS-010–FS-012 – Module access: Provides durable storage for dashboards, cards, and transactions data sets.
- FS-013–FS-016 – Per-card and analytics insights: Supports queries for per-card views and complex analytics aggregations.

---

## Cross-Cutting Concerns

- **Authentication & Authorization**: All UI access to dashboard, cards, transactions, and analytics endpoints is gated by authentication. Session management ensures that data is scoped per user, enforcing isolation between user profiles (TN-008). The API gateway validates tokens or sessions and propagates identity context to services.

- **Logging & Monitoring**: API requests, KPI computations, analytics jobs, and data mutations (card and transaction updates) are logged with correlation IDs. Monitoring dashboards track response times, error rates, and resource utilization. Logs clearly distinguish analytic-only operations from any real financial processing (TN-009).

- **Error Handling & Resilience**: The API gateway and services implement consistent error contracts, distinguishing validation errors (e.g., invalid card attributes, disallowed categories per BR-002) from system faults. User-facing UI displays informative error messages or empty states without breaking the dashboard experience (FS-001 alt flows, FS-002 alt flows, FS-010 alt flows). Graceful degradation is applied when partial data is available (e.g., missing card attributes or transactions), with indicators in the UI.

- **Security of Card and Transaction Data**: Even without real bank integration, card identifiers and transaction details are treated as sensitive. The data store uses encryption-at-rest; all APIs use TLS for encryption-in-transit (TN-004). Role-based access controls and least-privilege principles protect access to user card and transaction data. Design should avoid storing full PANs where possible, preferring tokens or masked values.

- **Responsive UI & Performance**: UI components and charting libraries are chosen for responsive behavior across devices and efficient client-side rendering (TN-001, TN-002, TN-007). Backend services support pagination and filtering to avoid large payloads, especially for transaction lists and analytics data. Client-side caching and lazy loading may be applied to improve perceived performance.

- **Configuration Management**: Aggregation rules, category lists, and visualization parameters are externalized to configuration, enabling evolution without code changes and ensuring consistency across services (BR-003–BR-009, CF-001–CF-003 recommendations).
