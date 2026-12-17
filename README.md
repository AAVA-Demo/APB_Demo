# Credit Card Expenditure Dashboard

This project is a single-page web application built with AngularJS 1.8.x to visualize and manage credit card expenditures.

## 1. Setup Instructions

The application is designed to run without any build process or backend server.

1.  **Prerequisites**: A modern web browser (e.g., Chrome, Firefox, Edge).
2.  **Download**: Place the `src` folder on your local machine.
3.  **Run**: Open the `src/index.html` file directly in your web browser.

That's it! The application will load, and the dashboard will be displayed with mock data.

## 2. Screenshots Mockup Description

*   **Main Dashboard View**: Upon loading, the user is greeted with a clean and modern interface. The top of the page features a header with the application title "Credit Card Dashboard" and a "Dark Mode" toggle switch.

*   **Credit Card Widgets**: Below the header, a row of three responsive Bootstrap cards is displayed, one for each credit card. Each card shows the card name, bank, masked card number, and key financial metrics: Credit Limit, Available Credit, and Outstanding balance, all formatted in Euros (€). The colors help distinguish between available credit (green) and outstanding balance (red).

*   **Data Visualizations**: 
    *   A large bar chart on the left, titled "Monthly Spend", visualizes total expenditure for each of the last 12 months.
    *   To its right, a doughnut chart titled "Top 5 Spending Categories" provides a quick overview of where the money is going, showing categories like Shopping, Electronics, and Food Delivery.

*   **Key Metrics & Analysis**: A section below the charts highlights:
    *   A "Monthly Spend Forecast" card, which displays a dynamically calculated estimate of the total spend for the current month.
    *   A "Top 5 Merchants" list, showing the merchants where the user has spent the most, along with the total amount for each.

*   **Transactions Table**: The main data table at the bottom lists all 100 mock transactions. It's a sortable and filterable table showing Date, Merchant, Category, Amount, and the Card used. Each row has a "View" button.

*   **Transaction Detail Modal**: Clicking the "View" button on a transaction opens a modal (popup) window. This modal displays all details of the selected transaction, including a unique Transaction ID and location.

*   **Dark Mode**: When the user clicks the dark mode toggle, the entire interface smoothly transitions to a dark theme, with a dark background and light text, which is easier on the eyes in low-light conditions.

## 3. Explanation of Architecture and Design Decisions

This application follows the classic **Model-View-Controller (MVC)** pattern, which is a cornerstone of AngularJS development.

*   **Model**: The *Model* is the data layer of the application. This is represented by the `dataService.js` service. 
    *   **Design Decision**: I created a dedicated service to handle all data operations. This is a critical design choice for **separation of concerns**. The service encapsulates the mock JSON data and the logic to retrieve it. By simulating an asynchronous API call (using `$q` and `$timeout`), the application is architected as it would be in a real-world scenario. If a real backend were to be integrated later, only this service would need to be modified to make HTTP requests (`$http`), and the rest of the application (controller and view) would remain unchanged. This makes the application scalable and maintainable.

*   **View**: The *View* is the presentation layer, which is what the user sees. This is defined in `index.html`.
    *   **Design Decision**: The view is purely declarative. It uses AngularJS directives (`ng-app`, `ng-controller`, `ng-repeat`, `ng-if`, `ng-click`, etc.) to bind to the data and logic exposed by the controller. There is no business logic in the HTML file. This keeps the view clean and focused on presentation. Bootstrap 5 is used for a responsive, mobile-first grid system and pre-styled components (like Cards and Modals), significantly speeding up UI development and ensuring a professional look.

*   **Controller**: The *Controller* (`dashboardController.js`) acts as the intermediary between the Model and the View.
    *   **Design Decision**: The controller's role is to fetch data from the service (`dataService`) and prepare it for the view. It exposes data and functions to the `$scope`. All logic for calculations (e.g., monthly forecasts, chart data aggregation), user interactions (e.g., sorting, showing a modal), and view state management (e.g., `loading` flag) resides here. This keeps the Model clean of view-specific logic and the View clean of any application logic.

*   **Modularity**: The application is structured into separate files with distinct responsibilities (`app.js` for module definition, `dataService.js` for data, `dashboardController.js` for control logic). This modularity, a key principle of robust software engineering, makes the codebase easier to understand, debug, and extend.

*   **PCI-DSS Compliance Considerations**: As a UI engineer with PCI-DSS expertise, I've ensured that sensitive data like the full credit card number is not stored or displayed. The mock data uses `XXXX` for masking, which is a visual representation of how such data should be handled. In a real application, the UI would receive already-masked data from a secure backend API, and no full PAN (Primary Account Number) would ever touch the browser's memory or logs, which is a fundamental requirement of PCI-DSS.
