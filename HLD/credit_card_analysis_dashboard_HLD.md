# Credit Card Analysis Dashboard – High Level Design

## 1. Architecture Narrative

The **Credit Card Analysis Dashboard** is a read‑only, responsive analytics module that provides cardholders with a consolidated view of their credit cards, spending, and key financial KPIs. It is intentionally isolated from any payment or fund‑transfer capability to keep the solution non‑transactional and out of PCI payment‑processing scope.

At a high level, the solution is composed of the following major components:

1. **Responsive Dashboard UI**  
   A single‑page web application (or web module) that renders KPIs, charts, and transaction lists. It consumes back‑end APIs to fetch card, balance, and transaction data and presents it using responsive layouts so that the same experience works across desktop, tablet, and mobile viewports. The UI enforces read‑only behavior (no payment, transfer, or loan actions) and implements client‑side routing and state management for filters and drill‑downs.

2. **Visualization & UI Component Library**  
   A reusable set of visual components such as KPI tiles, charts (e.g., bar/line/pie charts), and responsive tables/cards. It encapsulates chart rendering, responsive behavior (dynamic resizing, stacking, hiding/collapsing on small screens), and interaction patterns (tooltips, legends, touch gestures). It is integrated into the Dashboard UI and built on top of a responsive design system (e.g., Bootstrap/Material/Tailwind) and a mobile‑friendly charting library.

3. **Dashboard Aggregation Service (Backend API)**  
   A stateless service layer that exposes read‑only APIs for the dashboard. It aggregates data from the Card Data Service, applies business rules, and shapes API responses for the UI. Typical responsibilities include:
   - Serving consolidated KPIs (monthly spend, total credit limit, available credit, outstanding amount) across one or more cards.
   - Providing transaction feeds and category‑level aggregations for the requested time period.
   - Enforcing the non‑transactional business rules at the API level by exposing only GET/read endpoints and no payment/transfer/loan operations.

4. **Card Data Service (Simulated Data Source)**  
   An internal service boundary that encapsulates the canonical model for credit cards, balances, limits, and transactions. Owing to the constraint of **no real bank integration**, this service uses simulated or internally sourced data (e.g., seeded data in a database, CSV/JSON uploads, or fixtures). It exposes read‑only APIs to the Dashboard Aggregation Service. In future phases, real bank connectors can be plugged in behind this service without changing the dashboard contract.

5. **Analytics & Aggregation Engine**  
   A logical sub‑component that runs either inside the Dashboard Aggregation Service or next to the Card Data Service. It computes the analytical views needed for the dashboard, such as:
   - Category‑wise spending per period.
   - Monthly spend trends per card or portfolio.
   - Card‑wise spend breakdown and balances.  
   It may leverage database aggregation (SQL, OLAP) or an in‑memory analytics layer, but always exposes its results through read‑only APIs.

6. **Simulated Data Ingestion & Seeding Mechanism**  
   A back‑office mechanism (scripts, admin UI, or CI/CD tasks) to load and refresh sample card and transaction data into the Card Data Store. It supports JSON/CSV‑based seeding and refresh, ensuring that test and demo environments have realistic, but non‑live, data volumes and refresh patterns.

7. **Card Analytics Data Store**  
   A persistent store holding card metadata, account limits, balances, and transaction histories used for the dashboard. Because only simulated/internal data is used and the system is read‑only, the store can be a relational DB or equivalent, sized to handle realistic reporting volumes. The store is logically separated from any transactional payment systems and does not hold sensitive payment credentials such as CVV.

8. **Platform Services (Auth, Logging, Monitoring)**  
   Shared platform capabilities provide authentication, authorization, secure transport (TLS), centralized logging, monitoring, and alerting. They are leveraged by the Dashboard UI, Dashboard Aggregation Service, and Card Data Service to ensure security and operational visibility.

9. **API Gateway / Routing Layer (Optional)**  
   If the host platform uses an API gateway or service mesh, the Dashboard Aggregation Service and Card Data Service are exposed and protected through it. Gateway policies explicitly **block outbound connectors to real banks or payment gateways** and disallow calls to any payment/transfer APIs from the dashboard context.

### Interaction Overview

1. The **End User (Dashboard Viewer)** authenticates via the platform’s standard auth mechanism and accesses the **Responsive Dashboard UI** in a browser or mobile device.
2. The **Dashboard UI** calls the **Dashboard Aggregation Service** via read‑only APIs (e.g., `/cards`, `/cards/kpis`, `/cards/category-spend`, `/cards/monthly-spend`) with user and filter context (date range, selected cards, etc.).
3. The **Dashboard Aggregation Service** queries the **Card Data Service** (and underlying **Card Analytics Data Store**) to fetch raw card and transaction data, then:
   - Applies category mappings and aggregation logic via the **Analytics & Aggregation Engine**.
   - Computes portfolio‑level KPIs and trends.
4. The **Dashboard Aggregation Service** returns DTOs optimized for the UI. The **Visualization & UI Component Library** renders these as KPIs, charts, and tables, adapting layout per device size.
5. **Simulated Data Ingestion** jobs periodically seed or refresh data in the **Card Analytics Data Store**. CI/CD pipelines use the same mechanism to ready environments for testing.
6. Throughout, **Auth, Logging, Monitoring** and **API Gateway** controls ensure only read operations are allowed and that no payment, fund transfer, or loan functions are reachable, satisfying the core business rules and constraints.

---

## 2. Components & Responsibilities

### 2.1 Component List

| # | Component Name                        | Responsibility Summary                                                                                           | Implements |
|---|--------------------------------------|------------------------------------------------------------------------------------------------------------------|------------|
| 1 | Responsive Dashboard UI              | Render a responsive, read‑only credit card dashboard UI with KPIs, charts, and transaction views.               | FS-001, FS-002, FS-003, FS-004 |
| 2 | Visualization & UI Component Library | Provide reusable responsive KPIs, tables, and chart components for dashboard analytics views.                   | FS-001, FS-002, FS-003 |
| 3 | Dashboard Aggregation Service (API)  | Expose read‑only dashboard APIs, aggregate data across cards, and enforce non‑transactional behavior.           | FS-001, FS-002, FS-003, FS-004 |
| 4 | Analytics & Aggregation Engine       | Calculate KPIs, category‑wise spend, and monthly trends over card and transaction data.                         | FS-001, FS-002, FS-003 |
| 5 | Card Data Service                    | Provide canonical, read‑only access to card, balance, limit, and transaction data sourced from internal stores. | FS-001, FS-002, FS-003 |
| 6 | Card Analytics Data Store            | Persist simulated credit card and transaction data to support dashboard analytics.                              | FS-001, FS-002, FS-003 |
| 7 | Simulated Data Ingestion & Seeding   | Seed and refresh synthetic/sample card and transaction data for non‑production and demo environments.           | FS-005 |
| 8 | Platform Auth & Session Layer        | Authenticate users and manage session context for access to the dashboard module.                               | FS-004 |
| 9 | Logging, Monitoring & Audit          | Capture logs and audit trails for dashboard access and read operations.                                         | FS-006 |
|10 | API Gateway / Routing Layer          | Route and protect dashboard APIs; block calls to payment/transfer/loan functions and external banks.            | FS-004, FS-006 |

---

## 3. Functional Capabilities & Component Mapping

From the provided business overview and rules, we infer the following core functional capabilities (FS‑xxx). These are not strict requirements IDs but traceable functional slices derived from the inputs.

### FS-001 – View Consolidated Dashboard KPIs

**Description**  
Allow the user to view consolidated KPIs for one or multiple credit cards, including:
- Monthly Spend
- Total Credit Limit
- Available Credit
- Outstanding Amount

**Primary Components**
- **Responsive Dashboard UI** – Displays KPI tiles/cards and supports responsive layout for different devices.
- **Visualization & UI Component Library** – Provides KPI tile components and responsive layout primitives.
- **Dashboard Aggregation Service** – Computes KPIs per user and card set and exposes them via API.
- **Analytics & Aggregation Engine** – Performs the calculations and aggregations over underlying data.
- **Card Data Service & Card Analytics Data Store** – Supply underlying card, limit, balance, and transactional data.

**Business Rule Traceability**
- Aligns with overall business objective to provide visibility into monthly spending and balances.
- Must respect BR‑002/BR‑003/BR‑004/BR‑005 by remaining strictly read‑only.

---

### FS-002 – View Category-wise Spending Analytics (BR-001)

**Description**  
Provide interactive visualizations and/or layouts that show spending amounts grouped by category (Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous) for a selected period, enabling users to distinguish and compare categories.

**Primary Components**
- **Responsive Dashboard UI** – Hosts category filters, time‑range selectors, and renders category charts.
- **Visualization & UI Component Library** – Supplies chart components (e.g., bar/pie charts) with responsive support and touch interactions.
- **Dashboard Aggregation Service** – Offers APIs such as `/cards/category-spend` for a given period.
- **Analytics & Aggregation Engine** – Aggregates transaction data per category and time range.
- **Card Data Service & Card Analytics Data Store** – Store and supply categorized transaction records.

**Business Rule Traceability**
- Directly implements **BR‑001** by ensuring category‑wise spending is available and visualized when data exists for the selected period.

---

### FS-003 – View Transactions and Card-wise Spend Analysis

**Description**  
Allow users to:
- View a list of transactions per card and/or across cards for a selected period.
- View card‑wise spend and balances (e.g., per‑card monthly spend, outstanding amount, and utilization) to understand how each card is used.

**Primary Components**
- **Responsive Dashboard UI** – Renders transaction lists and card‑wise views with responsive tables or cards.
- **Visualization & UI Component Library** – Provides responsive table/list components and supporting charts for per‑card analysis.
- **Dashboard Aggregation Service** – Implements endpoints such as `/cards/{cardId}/transactions`, `/cards/spend-by-card`.
- **Analytics & Aggregation Engine** – Summarizes spend per card and supports filtering and pagination.
- **Card Data Service & Card Analytics Data Store** – Store transactions, card limits, balances, and metadata.

**Business Rule Traceability**
- Supports project scope: Dashboard, Cards, Transactions.
- Must adhere to BR‑002, BR‑003, BR‑004, BR‑005 by remaining non‑transactional (view only).

---

### FS-004 – Enforce Non-Transactional, Read-only Behavior (BR-002, BR-003, BR-004, BR-005)

**Description**  
Ensure that the dashboard **never** exposes or triggers:
- Credit card payments (e.g., pay bill, schedule payment).
- Fund transfers (to bank accounts, between cards, P2P).
- Loan‑related features (offers, applications, simulations, schedules).

**Primary Components**
- **Responsive Dashboard UI** – UI design excludes payment/transfer/loan buttons, menus, or links; navigation is restricted to analytic views.
- **Dashboard Aggregation Service** – Exposes only GET/read APIs; no endpoints exist for payments, transfers, or loans.
- **API Gateway / Routing Layer** – Policies explicitly block dashboard context from accessing any payment, transfer, or loan APIs.
- **Platform Auth & Session Layer** – Enforces RBAC so that even if other modules have transactional capabilities, the Credit Card Analysis Dashboard role/profile is read‑only.

**Business Rule Traceability**
- Implements **BR‑002, BR‑003, BR‑004, BR‑005** and related constraints from REQ‑015, REQ‑016, REQ‑017, CON‑002.

---

### FS-005 – Simulated/Internal Data Management (No Real Bank Integration)

**Description**  
Provide mechanisms to ingest, seed, and refresh simulated or internally generated data, since no real bank integration is allowed.

**Primary Components**
- **Simulated Data Ingestion & Seeding** – Jobs, scripts, or admin UIs to load CSV/JSON fixtures into the Card Analytics Data Store.
- **Card Data Service** – Exposes APIs over the ingested data and manages the canonical card/transaction schema.
- **Card Analytics Data Store** – Persists the simulated data with sufficient volume for realistic performance tests.

**Business Rule & Technical Note Traceability**
- Implements implications from **TN‑007, TN‑008, TN‑009, TN‑010, TN‑018, TN‑020, TN‑024, TN‑029** and constraints from **REQ‑014, CON‑001**.

---

### FS-006 – Operational Observability for a Read-only Dashboard

**Description**  
Provide logging, monitoring, and basic audit trails focused on read operations—accessing dashboards, viewing cards, and transactions—without payment approval or transaction‑processing workflows.

**Primary Components**
- **Logging, Monitoring & Audit** – Centralized log collection and visualization, plus minimal audit records for which user viewed which data ranges.
- **API Gateway / Routing Layer** – Request/response metrics and error codes for dashboard APIs.
- **Dashboard Aggregation Service & Card Data Service** – Emit structured logs, metrics, and traces.

**Technical Note Traceability**
- Aligns with **TN‑011, TN‑021, TN‑023, TN‑028**.

---

## 4. Cross-Cutting Concerns

Cross‑cutting concerns apply across components and are implemented once via platform or shared patterns rather than individually per component design.

### 4.1 Authentication & Authorization

- Use existing **Platform Auth & Session Layer** for user sign‑in and session management.
- Enforce **role‑based access control (RBAC)** so that only authorized credit‑card customers (and possibly internal support roles) can access the dashboard.
- Ensure that the Credit Card Analysis Dashboard roles are **read‑only**, even if the broader platform supports transactional banking.
- Propagate user identity and roles to backend services (e.g., via JWT or opaque tokens) to support per‑user data filtering.

### 4.2 Data Security & Privacy

- Transport security via **TLS** for all UI‑to‑API and service‑to‑service calls.
- Apply **masking / redaction** of card numbers and other sensitive identifiers in both UI and logs (e.g., show only last 4 digits).  
- If any real user accounts are ever used for testing, ensure alignment with internal privacy policies and reuse existing masking utilities from financial modules, in line with **TN‑012, TN‑027, TN‑028**.
- Maintain strict separation between the analytics data store and any transactional payment data to prevent scope creep into PCI processing.

### 4.3 Logging, Monitoring & Audit

- Centralize logs from UI (front‑end events), Dashboard Aggregation Service, Card Data Service, and API Gateway.  
- Focus logs and metrics on:
  - Response times for key dashboard APIs.
  - Errors fetching or aggregating data.
  - High‑level audit events (e.g., user X viewed dashboard for period Y, accessed card Z summary).
- Because there is no real bank integration, eliminate external API SLA/error complexity but consider **synthetic latency or fault injection** for realistic performance testing (TN‑011, TN‑020, TN‑023).

### 4.4 Error Handling & User Messaging

- Provide clear, user‑friendly error states in the UI for:
  - Data unavailable (e.g., seeding not completed).
  - Internal service failures (Card Data Service or Aggregation Service issues).
- Errors should make it clear that data is from internal/simulated sources and not live bank data where relevant.
- Backend services return standardized error formats (e.g., problem details JSON) so that the UI can handle them consistently.

### 4.5 Responsive UX & Accessibility

- Adopt a **responsive design system** with formally defined breakpoints (mobile, tablet, desktop) per **TN‑001, TN‑002, TN‑015, TN‑016, TN‑017, TN‑019, TN‑022, TN‑025, TN‑026, TN‑030**.
- Ensure that KPIs, charts, and tables:
  - Reflow or stack vertically on small screens.
  - Use touch‑friendly targets and gestures on mobile.
  - Support dynamic resizing and orientation changes without losing filter state.
- Include responsive behavior and basic accessibility checks in the definition of done and CI/UI test suites.

### 4.6 Testing & CI/CD

- Extend automated tests (unit, integration, UI) to cover:
  - Responsive layout verification across viewports.
  - Category‑wise aggregation correctness.
  - Read‑only enforcement (no payment/transfer/loan entry points).
- CI/CD pipelines should:
  - Build optimized CSS/JS bundles tailored for multiple devices (TN‑003, TN‑017, TN‑022).
  - Run viewport‑based automated UI tests (e.g., Cypress/Playwright) and basic visual regression tests.
  - Seed or refresh simulated data in target environments using the Simulated Data Ingestion mechanism (TN‑009, TN‑020).

---

## 5. JSON HLD Representation

```json
{
  "components": [
    {
      "name": "Responsive Dashboard UI",
      "responsibility": "Render a responsive, read-only credit card analysis dashboard with KPIs, charts, and transaction views across devices.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004"]
    },
    {
      "name": "Visualization & UI Component Library",
      "responsibility": "Provide reusable responsive KPI, chart, and table components for dashboard analytics views.",
      "implements": ["FS-001", "FS-002", "FS-003"]
    },
    {
      "name": "Dashboard Aggregation Service (API)",
      "responsibility": "Expose read-only dashboard APIs, aggregate data across cards, calculate KPIs, and enforce non-transactional behavior.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-004"]
    },
    {
      "name": "Analytics & Aggregation Engine",
      "responsibility": "Compute KPIs, category-wise spending, card-wise spend, and monthly trends over card and transaction data.",
      "implements": ["FS-001", "FS-002", "FS-003"]
    },
    {
      "name": "Card Data Service",
      "responsibility": "Provide canonical, read-only access to simulated or internally sourced card, balance, limit, and transaction data.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-005"]
    },
    {
      "name": "Card Analytics Data Store",
      "responsibility": "Persist simulated credit card and transaction data used for analytics and dashboard queries.",
      "implements": ["FS-001", "FS-002", "FS-003", "FS-005"]
    },
    {
      "name": "Simulated Data Ingestion & Seeding",
      "responsibility": "Load and refresh synthetic or internally sourced card and transaction datasets into the analytics data store.",
      "implements": ["FS-005"]
    },
    {
      "name": "Platform Auth & Session Layer",
      "responsibility": "Authenticate users, manage sessions, and enforce read-only RBAC for access to the credit card analysis dashboard.",
      "implements": ["FS-004"]
    },
    {
      "name": "Logging, Monitoring & Audit",
      "responsibility": "Provide centralized logging, metrics, and audit trails for dashboard access and read operations.",
      "implements": ["FS-006"]
    },
    {
      "name": "API Gateway / Routing Layer",
      "responsibility": "Route and protect dashboard APIs while blocking access to payment, transfer, loan services, and real bank integrations.",
      "implements": ["FS-004", "FS-006"]
    }
  ],
  "cross_cutting_concerns": [
    "Authentication and authorization via a shared platform auth and session layer, including RBAC that enforces read-only access for dashboard users.",
    "Data security and privacy measures, including TLS for all communications, masking/redaction of sensitive card identifiers, and separation from transactional payment data stores.",
    "Centralized logging, monitoring, and minimal audit trails focused on read operations and API performance, with optional synthetic latency/fault injection for realistic testing.",
    "Consistent error handling and user messaging that clearly indicate internal/simulated data sources and distinguish between data unavailability and system failures.",
    "Responsive UX and accessibility practices, including defined breakpoints, touch-friendly components, dynamic chart/table resizing, and preservation of filters and state across layout changes.",
    "Testing and CI/CD practices that cover responsive behavior, analytic correctness, read-only enforcement, optimized front-end bundles, and automated seeding of simulated data in environments."
  ],
  "narrative": "The Credit Card Analysis Dashboard is a read-only, responsive analytics module that provides users with a consolidated view of multiple credit cards, KPIs, and spending insights while explicitly excluding any payment, transfer, or loan capabilities. A Responsive Dashboard UI built on a visualization component library consumes read-only APIs exposed by a Dashboard Aggregation Service. This service aggregates data from a Card Data Service and underlying Card Analytics Data Store, with an Analytics & Aggregation Engine computing category-wise spending, card-wise spend, and monthly KPIs. All card and transaction data is simulated or internally sourced, ingested via a Simulated Data Ingestion & Seeding mechanism due to constraints that prohibit real bank integration. Cross-cutting concerns such as authentication, authorization, security, logging, monitoring, and responsive UX are implemented via shared platform services and design patterns, ensuring that the dashboard remains secure, observable, and performant across devices while staying strictly non-transactional."
}
```
