describe('Controller: dashboardController', function () {

    // load the controller's module
    beforeEach(module('creditCardDashboardApp'));

    var dashboardController, scope, $q, mockDataService;

    var mockSuccessData = {
        data: {
            "credit_card": {
                "card_holder_name": "John Doe",
                "card_number": "**** **** **** 1234",
                "expiry_date": "12/25",
                "balance": 5000.00,
                "currency": "USD"
            },
            "transactions": [
                { "id": 1, "date": "2023-10-01", "description": "Coffee Shop", "amount": -5.00, "type": "debit" },
                { "id": 2, "date": "2023-10-02", "description": "Salary", "amount": 2000.00, "type": "credit" }
            ],
            "spending_by_category": {
                "Food": 150.00,
                "Shopping": 300.00,
                "Utilities": 80.00
            }
        }
    };

    beforeEach(inject(function($controller, $rootScope, _$q_) {
        $q = _$q_;
        scope = $rootScope.$new();

        // Create a mock for dataService
        mockDataService = {
            getCreditCardData: jasmine.createSpy('getCreditCardData')
        };

        // Function to create the controller
        var createController = function() {
             dashboardController = $controller('dashboardController', {
                '$scope': scope,
                'dataService': mockDataService
            });
        };

        // Default spy behavior for success
        mockDataService.getCreditCardData.and.returnValue($q.resolve(mockSuccessData));
        
        createController();
    }));

    /*
    Test Documentation:
    - Test Name: dashboardController_Initialization_Success
    - Purpose: To verify the controller correctly initializes scope variables on successful data fetch.
    - Scenario: The controller is instantiated, and the mocked dataService returns a successful promise.
    - Expected Result: Scope variables (card, transactions, chartData) are populated with the mock data.
    */
    it('should populate scope with card data on successful fetch', function() {
        // The controller initialization triggers the call. We need to resolve the promise.
        scope.$apply(); // Propagates promise resolution

        expect(mockDataService.getCreditCardData).toHaveBeenCalled();
        expect(scope.card).toEqual(mockSuccessData.data.credit_card);
        expect(scope.transactions).toEqual(mockSuccessData.data.transactions);
        expect(scope.error).toBeNull();
    });

    /*
    Test Documentation:
    - Test Name: dashboardController_Initialization_ChartDataPopulation
    - Purpose: To verify the controller correctly processes and populates chart data.
    - Scenario: On successful data fetch, the controller processes the 'spending_by_category' data.
    - Expected Result: The scope's chartData object should contain labels and data for the chart.
    */
    it('should populate chart data correctly on successful fetch', function() {
        scope.$apply(); // Resolve the promise

        var expectedChartData = {
            labels: ['Food', 'Shopping', 'Utilities'],
            data: [150.00, 300.00, 80.00]
        };

        expect(scope.chartData.labels).toEqual(expectedChartData.labels);
        expect(scope.chartData.data).toEqual(expectedChartData.data);
    });

    /*
    Test Documentation:
    - Test Name: dashboardController_Initialization_Error
    - Purpose: To verify the controller's error handling during initialization.
    - Scenario: The controller is instantiated, but the mocked dataService returns a rejected promise.
    - Expected Result: The scope's 'error' variable should be set to an error message.
    */
    it('should set an error message on scope if data fetch fails', function () {
        // Override the default spy behavior for this test
        mockDataService.getCreditCardData.and.returnValue($q.reject('API Error'));
        
        // Re-create controller for this specific scenario
        inject(function($controller) {
            dashboardController = $controller('dashboardController', {
                '$scope': scope,
                'dataService': mockDataService
            });
        });

        scope.$apply(); // Propagates promise rejection

        expect(scope.error).toBe('Failed to load data.');
        expect(scope.card).toEqual({}); // Initial state
        expect(scope.transactions).toEqual([]); // Initial state
    });

    /*
    Coverage Report:
    - Functions tested: 
        - Controller initialization logic.
        - Success callback of dataService.getCreditCardData().
        - Error callback of dataService.getCreditCardData().
    - Scenarios covered:
        - Successful data fetch and scope population.
        - Correct processing of data for chart visualization.
        - Failed data fetch and error message handling.
    - Uncovered scenarios: 
        - Data fetch returns empty or malformed data.
        - Edge cases in transaction data (e.g., no transactions).
    */
});