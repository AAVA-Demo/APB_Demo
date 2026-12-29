# Credit Card Analysis Dashboard – High-Level Design

## 1. Architecture Narrative

### 1.1 Overview
The **Credit Card Analysis Dashboard** is a responsive, read-only web application that provides a consolidated view of a user’s credit cards, KPIs, and analytics such as category-wise spending, monthly trends, and card-wise comparison. It operates entirely on internal or mock data sources (no real bank or payment gateway integrations) and exposes visualization and insight capabilities via a modern front end backed by a thin API and analytics layer.

The solution is organized into the following major components:

1. **Responsive Web UI**  
   SPA-style front-end responsible for rendering dashboard pages, KPIs, charts, and transaction lists, and adapting layout across devices.

2. **Dashboard API Gateway**  
   Backend-for-frontend (BFF) or lightweight API gateway that exposes REST/JSON endpoints tailored for the dashboard (e.g., `/cards`, `/kpis`, `/transactions`, `/analytics`).

3. **Card & Transaction Service**  
   Domain service encapsulating access to card and transaction data, including mock/in-memory/test datasets, data refresh logic, and canonical models.

4. **Analytics & Aggregation Service**  
   Service responsible for KPI computation, time-series aggregation, card-wise and category-wise analysis, and preparation of data structures optimized for visualization.

5. **Transaction Classification Engine**  
   Component that assigns each transaction to exactly one spending category, including fallback to `Miscellaneous` per business rules.

6. **Test Data & Mock Data Provider**  
   Infrastructure and services for loading, resetting, and versioning synthetic card and transaction datasets used across environments.

7. **Data Store**  
   A persistence layer (e.g., relational DB or document store) holding canonical entities: User, Card, Transaction, Category, and precomputed aggregates where needed.

8. **Security & Access Control Layer**  
   Cross-cutting authentication and authorization applied at the API gateway and service layers to protect access to financial-style data, even though it is synthetic.

9. **Observability & Operations**  
   Central logging, metrics, and error monitoring across services, with focus on internal data consistency and mock data pipelines rather than external integrations.

The system is strictly **read-only** from a financial standpoint: it does not support card payments, fund transfers, or loans. Those capabilities are explicitly excluded at both UI and API levels.

### 1.2 Component Responsibilities and Interactions

#### 1.2.1 Responsive Web UI
**Responsibilities**
- Render the main dashboard, card list, per-card KPIs, KPIs summary, category-wise charts, trends, card-wise comparison, and transaction lists.
- Implement responsive layout behavior for mobile, tablet, and desktop using a layout engine (CSS Grid/Flexbox plus design system tokens and breakpoint-based layouts per TN-001, TN-004, TN-012, TN-015, TN-019).
- Orchestrate user interactions, filtering, and drill-down (e.g., selecting cards, changing time ranges, clicking chart segments).
- Present read-only states for payments, transfers, and loans; do not render any actionable controls that would initiate such flows.
- Handle empty, partial, and error states as specified in the functional specs.

**Interactions**
- Calls the Dashboard API Gateway for:
  - Card lists and per-card KPIs.
  - Dashboard-level KPIs and trends.
  - Category-wise and card-wise spend analytics.
  - Transaction lists with filters and pagination.
- Receives JSON responses already shaped for UI (minimizing client-side computation.

#### 1.2.2 Dashboard API Gateway
**Responsibilities**
- Provide a BFF-style API surface tailored to dashboard views (e.g., `/dashboard/summary`, `/dashboard/cards`, `/dashboard/transactions`, `/dashboard/analytics/category-spend`, `/dashboard/analytics/trends`, `/dashboard/analytics/card-spend`).
- Perform authentication and authorization checks for each request.
- Orchestrate calls to the Card & Transaction Service, Analytics & Aggregation Service, and Classification Engine as needed, composing responses for the UI.
- Enforce read-only behavior by not exposing any payment, transfer, or loan endpoints.

**Interactions**
- Validates user tokens/identity with the Security & Access Control Layer.
- Invokes domain services (Card & Transaction Service, Analytics & Aggregation Service, Classification Engine) for data retrieval and computation.
- Reads and writes to Data Store indirectly through the services.

#### 1.2.3 Card & Transaction Service
**Responsibilities**
- Expose APIs for retrieving:
  - Cards associated with a user (including single, multiple, or zero-card scenarios).
  - Transaction lists for given cards, date ranges, categories, and paging parameters.
- Implement the canonical data model for Card, Transaction, and associated entities (per TN-013).
- Abstract the underlying data source, which is mock/synthetic (per TN-005, TN-007, TN-017), so that future integration with real banking systems can be added behind this service without changing the dashboard API.
- Implement data freshness and refresh mechanisms (batch jobs, scheduled tasks, or manual triggers) to keep Monthly Spend, Outstanding Amount, and Available Credit calculations meaningful (TN-006).

**Interactions**
- Reads card and transaction data from the Data Store.
- Uses Test Data & Mock Data Provider to seed or reset data in non-production environments (TN-005, TN-020).
- Feeds transaction data to the Classification Engine for category assignment before persistence or on-demand.

#### 1.2.4 Analytics & Aggregation Service
**Responsibilities**
- Compute dashboard-level KPIs:
  - Monthly Spend across all cards.
  - Total Credit Limit.
  - Available Credit across cards.
  - Outstanding Amount across cards.
- Compute per-card KPIs used in card tiles and details.
- Perform time-series aggregation for Monthly Spend trends over configurable historical ranges.
- Aggregate spend by category and by card for visualizations and pattern analysis.
- Provide APIs that the Dashboard API Gateway calls to obtain precomputed or on-the-fly analytics results.

**Interactions**
- Queries Card & Transaction Service or Data Store directly for raw card and transaction data.
- Uses outputs from the Classification Engine (category tags) in its aggregations.
- Exposes endpoints such as `/analytics/kpis`, `/analytics/category`, `/analytics/trends`, `/analytics/card-comparison`.

#### 1.2.5 Transaction Classification Engine
**Responsibilities**
- Classify each transaction into exactly one of the defined spending categories (BR-001):
  - Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous.
- Apply fallback logic when a transaction cannot be confidently mapped to a specific category (BR-002), assigning it to `Miscellaneous`.
- Provide consistent classification results for use in KPIs, category-wise charts, and spending pattern analysis.

**Interactions**
- Integrated with Card & Transaction Service as part of transaction ingestion or update flow.
- Exposes a classification function or microservice that can be invoked during batch data loading from the Test Data & Mock Data Provider.

#### 1.2.6 Test Data & Mock Data Provider
**Responsibilities**
- Provide mechanisms to generate, load, reset, and version synthetic credit card and transaction data (TN-005, TN-020).
- Support multiple scenarios (e.g., single card vs. multiple cards, high utilization vs. low utilization, varied category mixes) for QA and performance testing.
- Ensure data structures align with canonical models of the Card & Transaction Service (TN-013).

**Interactions**
- Loads mock data into the Data Store via the Card & Transaction Service or direct data pipelines.
- Triggers the Transaction Classification Engine to ensure transactions are categorized during load.

#### 1.2.7 Data Store
**Responsibilities**
- Persist user, card, transaction, and category data, along with optional precomputed aggregates (e.g., monthly summaries) to reduce runtime computation on low-powered devices (TN-002, TN-016).
- Maintain indexes for efficient retrieval of cards by user, transactions by card/date/category, and aggregated slices used by analytics.

**Interactions**
- Read/write via Card & Transaction Service for canonical operations.
- Read for analytics computations (Analytics & Aggregation Service) and for UI data retrieval.

#### 1.2.8 Security & Access Control Layer
**Responsibilities**
- Authenticate users accessing the dashboard and authorize access to card and transaction data (TN-008, TN-018).
- Ensure communication between UI and backend, and between backend services, is encrypted in transit.
- Ensure that sensitive-style fields (e.g., identifiers, masked card numbers) are stored and exposed safely without storing full PANs where not required (TN-009).

**Interactions**
- Integrates with identity provider / auth server to validate tokens.
- Enforces access control in the Dashboard API Gateway and backend services.

#### 1.2.9 Observability & Operations
**Responsibilities**
- Centralized logging of API calls, classification operations, and analytics computations.
- Monitoring key performance and reliability metrics (e.g., dashboard load latency, API error rates, classification failures) with emphasis on internal data pipeline issues rather than external network errors (TN-014).
- Support for responsive and cross-device testing instrumentation (TN-003), including synthetic checks for major viewport breakpoints.

**Interactions**
- Collects logs and metrics from all components.
- Integrates with CI/CD and testing frameworks to validate responsive behavior and data correctness.

---

## 2. Component-to-Functional-Spec Mapping

The table below maps each functional capability (FS-xxx) to the component(s) that implement it.

### 2.1 Component Summary

| Component Name                     | Responsibility Summary                                                                                     | Implements |
|-----------------------------------|-----------------------------------------------------------------------------------------------------------|------------|
| Responsive Web UI                 | Renders dashboard, KPIs, charts, transactions; manages filters, drill-down, responsive layout.           | FS-001–FS-015 |
| Dashboard API Gateway             | Fronts all dashboard APIs; orchestrates calls to domain and analytics services; enforces read-only scope.| FS-001–FS-015 |
| Card & Transaction Service        | Manages cards and transactions; provides retrieval/filtering; underpins KPIs and analytics.              | FS-001, FS-002, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-010, FS-011, FS-015 |
| Analytics & Aggregation Service   | Computes KPIs, trends, category-wise and card-wise analytics, spending patterns.                         | FS-001, FS-003, FS-004, FS-005, FS-006, FS-007, FS-008, FS-009, FS-011, FS-015 |
| Transaction Classification Engine | Categorizes transactions into spending categories with Miscellaneous fallback.                           | FS-007, FS-010, FS-015 (and supports BR-001, BR-002) |
| Test Data & Mock Data Provider    | Seeds and manages synthetic card and transaction data across environments.                               | FS-001–FS-011, FS-015 (indirect support) |
| Data Store                        | Persists canonical entities and aggregates used throughout the dashboard.                                | FS-001–FS-011, FS-015 (indirect support) |
| Security & Access Control Layer   | Authenticates/authorizes access; protects synthetic financial data.                                      | FS-001–FS-015 (cross-cutting) |
| Observability & Operations        | Logging, metrics, monitoring, and test support for responsiveness and data pipelines.                    | FS-001–FS-015 (cross-cutting) |

### 2.2 Detailed Mapping by Functional Spec

#### FS-001 – View consolidated dashboard of all managed credit cards
**Components**
- **Responsive Web UI** – Renders consolidated dashboard with KPIs and card summaries; shows empty/error/partial states.
- **Dashboard API Gateway** – Provides consolidated `/dashboard/summary` endpoint; orchestrates retrieval of cards and KPIs.
- **Card & Transaction Service** – Supplies list of user cards and base card data.
- **Analytics & Aggregation Service** – Aggregates card data into dashboard-level KPIs and summary metrics.
- **Data Store** – Stores cards and any precomputed aggregates.

#### FS-002 – Support viewing one or multiple credit cards per user account
**Components**
- **Responsive Web UI** – Displays card tiles/list or grid, supporting single/multiple/no-card scenarios.
- **Dashboard API Gateway** – Exposes `/dashboard/cards` endpoint.
- **Card & Transaction Service** – Retrieves all cards associated with the user and necessary metadata.
- **Data Store** – Persists card entities and associations to users.

#### FS-003 – Display Monthly Spend KPI aggregated across all dashboard credit cards
**Components**
- **Responsive Web UI** – Displays Monthly Spend KPI with appropriate formatting and states (zero, partial, unavailable).
- **Dashboard API Gateway** – Calls analytics endpoint for Monthly Spend; surfaces error/partial states to UI.
- **Analytics & Aggregation Service** – Computes Monthly Spend for configured period across all cards.
- **Card & Transaction Service** – Supplies transaction data filtered by date and card set.
- **Data Store** – Stores transaction history used by analytics.

#### FS-004 – Display Total Credit Limit KPI aggregated across all dashboard credit cards
**Components**
- **Responsive Web UI** – Shows Total Credit Limit value and handles N/A/error states.
- **Dashboard API Gateway** – Exposes `/analytics/kpis` or similar endpoint for Total Credit Limit.
- **Analytics & Aggregation Service** – Aggregates credit limits across cards with business rules for missing limits.
- **Card & Transaction Service** – Provides card credit limit fields.
- **Data Store** – Stores card limit data.

#### FS-005 – Display Available Credit KPI aggregated across all dashboard credit cards
**Components**
- **Responsive Web UI** – Renders Available Credit KPI and partial-data indicators.
- **Dashboard API Gateway** – Provides endpoint for Available Credit KPI.
- **Analytics & Aggregation Service** – Computes per-card and aggregated Available Credit using configured formula.
- **Card & Transaction Service** – Supplies card limit and utilization/outstanding data.
- **Data Store** – Stores required fields for utilization and limits.

#### FS-006 – Display Outstanding Amount KPI aggregated across all dashboard credit cards
**Components**
- **Responsive Web UI** – Displays Outstanding Amount KPI, including zero and error states.
- **Dashboard API Gateway** – Exposes endpoint to retrieve Outstanding Amount KPI.
- **Analytics & Aggregation Service** – Sums outstanding amounts across cards, handling missing data.
- **Card & Transaction Service** – Provides per-card outstanding balances.
- **Data Store** – Stores outstanding amount values.

#### FS-007 – View interactive visualization of category-wise spending
**Components**
- **Responsive Web UI** – Renders interactive charts (e.g., pie/bar) for category-wise spending; supports filters and drill-down.
- **Dashboard API Gateway** – Orchestrates calls to analytics to provide aggregated category-wise spend for selected scope.
- **Analytics & Aggregation Service** – Aggregates categorized transaction amounts by category and calculates percentages.
- **Transaction Classification Engine** – Assigns categories to transactions per BR-001 and BR-002, ensuring Miscellaneous fallback.
- **Card & Transaction Service** – Supplies categorized transactions.
- **Data Store** – Stores category assignments and categorized transactions.

#### FS-008 – View Monthly Spend trends over time in a dashboard component
**Components**
- **Responsive Web UI** – Displays trend charts (line/bar) for Monthly Spend over time; supports user adjustments to time range/card set.
- **Dashboard API Gateway** – Provides trend API endpoints and passes user-selected filters.
- **Analytics & Aggregation Service** – Aggregates spend by time bucket across cards and periods; handles partial or missing history.
- **Card & Transaction Service** – Supplies historical transaction data.
- **Data Store** – Persists historical transactions and optional pre-aggregated summaries.

#### FS-009 – View card-wise spend analysis and compare spending across different credit cards
**Components**
- **Responsive Web UI** – Renders comparison visualizations (e.g., bar chart or table) per card; supports filter changes.
- **Dashboard API Gateway** – Exposes card-wise analytics endpoint.
- **Analytics & Aggregation Service** – Computes spend per card and derived metrics such as share of total.
- **Card & Transaction Service** – Supplies per-card transactions for the selected period.
- **Data Store** – Stores underlying transaction data.

#### FS-010 – View transactions associated with the user’s credit cards in a transactions section
**Components**
- **Responsive Web UI** – Displays transactions list with paging/scrolling and filters; shows empty/error states.
- **Dashboard API Gateway** – Provides `/transactions` endpoint supporting filtering by card, date range, category, etc.
- **Card & Transaction Service** – Retrieves transaction records based on filter criteria; supports pagination and optimized queries (TN-016).
- **Transaction Classification Engine** – Ensures each transaction has a category to display, aligning with category views.
- **Data Store** – Persists transaction records and indexes for efficient retrieval.

#### FS-011 – View per-card KPIs: monthly spending, credit limit, available credit, and outstanding balance
**Components**
- **Responsive Web UI** – Renders per-card tiles or detail panels with KPIs for each card; handles missing-data indicators.
- **Dashboard API Gateway** – Orchestrates retrieval of per-card KPI sets.
- **Analytics & Aggregation Service** – Computes per-card monthly spend and available credit as needed.
- **Card & Transaction Service** – Supplies base card fields (limit, outstanding, utilization) and card-level transaction data.
- **Data Store** – Stores card and transaction data underlying the KPIs.

#### FS-012 – Restrict card payment initiation from within the dashboard
**Components**
- **Responsive Web UI** – Does not render payment initiation controls; hides/disables any legacy payment UI.
- **Dashboard API Gateway** – Does not expose payment APIs; rejects or redirects any attempted calls to payment routes.
- **Security & Access Control Layer** – Ensures unexpected payment endpoints are not accessible from dashboard clients.
- **Observability & Operations** – Logs attempts to access payment routes for audit and verification.

#### FS-013 – Restrict fund transfer initiation from within the dashboard
**Components**
- **Responsive Web UI** – Excludes or disables any fund transfer UI elements.
- **Dashboard API Gateway** – Does not expose or passes through fund transfer initiation APIs; returns 404/403 for such attempts.
- **Security & Access Control Layer** – Enforces route-level access controls to prevent transfer initiation.
- **Observability & Operations** – Logs and monitors any attempted access to transfer functionality.

#### FS-014 – Restrict loan initiation or loan management features within the dashboard
**Components**
- **Responsive Web UI** – Omits all loan-related navigation, tiles, and actions.
- **Dashboard API Gateway** – Does not expose loan initiation/management APIs; redirects or errors on legacy routes.
- **Security & Access Control Layer** – Ensures no loan-related operations can be invoked from the dashboard context.
- **Observability & Operations** – Captures attempts to invoke loan routes as part of scope enforcement.

#### FS-015 – Provide visualizations or summaries to identify spending patterns by category
**Components**
- **Responsive Web UI** – Presents category-based summaries and insights (charts, tables, highlights) and allows filter changes.
- **Dashboard API Gateway** – Exposes endpoints to retrieve category-level pattern analytics.
- **Analytics & Aggregation Service** – Computes category-level statistics (share of spend, trends per category) and pattern indicators.
- **Transaction Classification Engine** – Provides the categorized transactions that underlie category patterns.
- **Card & Transaction Service** – Supplies categorized transaction data over sufficient history.
- **Data Store** – Stores categorized transactions and derived metrics.

---

## 3. Cross-Cutting Concerns

The following cross-cutting concerns apply across components and are implemented centrally rather than per component in this HLD.

### 3.1 Authentication and Authorization
- All dashboard access requires authenticated users; anonymous access is not allowed.
- Authorization is enforced at API Gateway and service layers to ensure users only see their own cards and transactions.
- JWT or session tokens are validated on every API call; scopes/claims are used to restrict access to read-only dashboard features.
- Even though data is synthetic, access control aligns with best practices for financial data (TN-008, TN-018).

### 3.2 Data Security and Privacy
- All communications between UI and backend services use TLS.
- Card numbers are stored and displayed in masked form only; full PANs are not stored where not required (TN-009).
- Secrets and configuration for non-dashboard services (e.g., payment gateways, if they exist elsewhere in the enterprise) are not referenced by this module (TN-010, TN-011).

### 3.3 Logging, Monitoring, and Audit
- Centralized structured logging for:
  - API requests/responses (excluding sensitive payload details).
  - Classification errors and category assignment fallbacks.
  - Analytics computation failures and partial data conditions.
  - Unauthorized or out-of-scope access attempts to payments, transfers, and loans.
- Metrics and dashboards for operational health (API latency, error rates, classification throughput, data refresh success rates) with emphasis on internal data pipeline stability (TN-014).

### 3.4 Error Handling and Resilience
- Consistent error model for API responses (e.g., standardized error codes and messages) to drive UI error states described in FS alt flows.
- Graceful degradation in case of partial data availability: aggregates computed from available data are clearly marked as partial where applicable.
- Timeouts, retries, and circuit breakers within backend services to avoid cascading failures, even though there are no external bank integrations.

### 3.5 Performance and Responsiveness
- Front end optimized for mobile and low-powered devices (TN-002): code splitting, lazy loading of secondary views (e.g., trends, analytics), and minimal bundle size.
- Server-side aggregation to reduce client data processing (TN-016), especially for large transaction volumes and historical analytics.
- Use of pagination and windowed queries for transaction lists (TN-016).

### 3.6 Responsive Design and UX Consistency
- Design system tokens governing breakpoints, spacing, typography, and component behavior (TN-001, TN-012, TN-015, TN-019).
- Layout configuration defining breakpoint-to-layout mapping (TN-004), including reflow of KPIs and panels from multi-column desktop grids to stacked mobile views.
- Automated responsive and visual regression testing across key breakpoints (TN-003).

### 3.7 Test Data Management
- Robust mechanisms to load, reset, and version synthetic datasets for different scenarios (TN-005, TN-020).
- Alignment between test data structures and canonical domain models (TN-013).
- Environment-specific datasets to support development, QA, demo, and performance testing scenarios without external dependencies (TN-017).

---

## 4. JSON HLD Representation

```json
{
  "components": [
    {
      "name": "Responsive Web UI",
      "responsibility": "Render responsive dashboard views, KPIs, analytics charts, and transaction lists; manage user interactions, filters, and drill-down; enforce read-only scope at the UI level.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-012", "FS-013", "FS-014", "FS-015"]
    },
    {
      "name": "Dashboard API Gateway",
      "responsibility": "Provide BFF-style REST APIs for the dashboard, orchestrate calls to domain and analytics services, apply authentication/authorization, and enforce read-only behavior.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-012", "FS-013", "FS-014", "FS-015"]
    },
    {
      "name": "Card & Transaction Service",
      "responsibility": "Manage canonical models and retrieval of cards and transactions, abstract mock data sources, provide filtered and paginated access, and supply data for KPIs and analytics.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-015"]
    },
    {
      "name": "Analytics & Aggregation Service",
      "responsibility": "Compute dashboard-level and per-card KPIs, monthly spend trends, category-wise and card-wise analytics, and spending pattern insights.",
      "implements": ["FS-001", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-011", "FS-015"]
    },
    {
      "name": "Transaction Classification Engine",
      "responsibility": "Assign each transaction to exactly one spending category with fallback to Miscellaneous; provide consistent categorization for analytics and visualization.",
      "implements": ["FS-007", "FS-010", "FS-015"]
    },
    {
      "name": "Test Data & Mock Data Provider",
      "responsibility": "Generate, load, reset, and version synthetic credit card and transaction data aligned with canonical models to support all dashboard scenarios.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-015"]
    },
    {
      "name": "Data Store",
      "responsibility": "Persist users, cards, transactions, categories, and optional aggregates; provide indexed access patterns to support KPIs, analytics, and transaction views.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-015"]
    },
    {
      "name": "Security & Access Control Layer",
      "responsibility": "Authenticate users, authorize access to card and transaction data, and ensure data is protected in transit and at rest within the dashboard scope.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-012", "FS-013", "FS-014", "FS-015"]
    },
    {
      "name": "Observability & Operations",
      "responsibility": "Provide centralized logging, metrics, monitoring, and testing support for responsive behavior and data pipeline integrity.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004", "FS-005", "FS-006", "FS-007", "FS-008", "FS-009", "FS-010", "FS-011", "FS-012", "FS-013", "FS-014", "FS-015"]
    }
  ],
  "cross_cutting_concerns": [
    "Authentication and authorization for all dashboard access, enforced at API gateway and service layers.",
    "Data security and privacy, including TLS in transit, masked card identifiers, and exclusion of full PAN storage where not required.",
    "Centralized logging, monitoring, and audit for API calls, analytics operations, classification, and out-of-scope access attempts.",
    "Standardized error handling and graceful degradation for partial/unavailable data across all UI components.",
    "Performance optimization and responsiveness, including server-side aggregation, pagination, and front-end code splitting and lazy loading.",
    "Responsive design and UX consistency driven by design system tokens, breakpoint-aware layouts, and automated visual regression tests.",
    "Test data lifecycle management for synthetic card and transaction datasets across environments, aligned with canonical models."
  ],
  "narrative": "The Credit Card Analysis Dashboard is a responsive, read-only web application that consolidates multiple credit cards, KPIs, and analytics into a single view for authenticated users. A Responsive Web UI consumes tailored REST APIs from a Dashboard API Gateway, which orchestrates calls to domain and analytics services while enforcing authentication, authorization, and read-only scope. Card and transaction data is managed by a Card & Transaction Service backed by a canonical Data Store and seeded by a Test Data & Mock Data Provider, reflecting the absence of real bank integrations. A Transaction Classification Engine assigns each transaction to exactly one spending category, providing the foundation for category-wise analytics. An Analytics & Aggregation Service computes dashboard-level and per-card KPIs, monthly trends, category-wise and card-wise spend, and spending pattern insights. Cross-cutting concerns such as security, logging, error handling, performance optimization, responsive design, and test data management ensure the dashboard remains robust, performant, and maintainable across devices and environments while explicitly excluding payments, fund transfers, and loans from its scope."
}
```
