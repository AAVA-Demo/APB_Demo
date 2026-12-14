describe('Service: dataService', function () {

    // load the service's module
    beforeEach(module('creditCardDashboardApp'));

    // instantiate service
    var dataService, $httpBackend;

    beforeEach(inject(function (_dataService_, _$httpBackend_) {
        dataService = _dataService_;
        $httpBackend = _$httpBackend_;
    }));

    afterEach(function() {
        $httpBackend.verifyNoOutstandingExpectation();
        $httpBackend.verifyNoOutstandingRequest();
    });

    /*
    Test Documentation:
    - Test Name: dataService_getCreditCardData_Success
    - Purpose: To verify that the dataService can successfully fetch credit card data.
    - Scenario: The service's getCreditCardData method is called, and the backend returns a successful response.
    - Expected Result: The promise returned by getCreditCardData should resolve with the mock data.
    */
    it('should return credit card data on successful API call', function () {
        var mockData = { credit_card: { number: '1234' }, transactions: [] };
        $httpBackend.expectGET('data/creditcard.json').respond(200, mockData);

        var promise = dataService.getCreditCardData();
        var result;

        promise.then(function(response) {
            result = response.data;
        });

        $httpBackend.flush();

        expect(result).toEqual(mockData);
    });

    /*
    Test Documentation:
    - Test Name: dataService_getCreditCardData_Error
    - Purpose: To verify the error handling of the dataService when fetching data fails.
    - Scenario: The service's getCreditCardData method is called, and the backend returns an error response.
    - Expected Result: The promise returned by getCreditCardData should be rejected with an error status.
    */
    it('should handle error on failed API call', function () {
        $httpBackend.expectGET('data/creditcard.json').respond(500, 'Server Error');

        var promise = dataService.getCreditCardData();
        var errorResponse;

        promise.catch(function(error) {
            errorResponse = error;
        });

        $httpBackend.flush();

        expect(errorResponse.status).toBe(500);
        expect(errorResponse.data).toBe('Server Error');
    });

    /*
    Coverage Report:
    - Functions tested: getCreditCardData
    - Scenarios covered: 
        - Successful data fetch (200 OK).
        - Failed data fetch (500 Server Error).
    - Uncovered scenarios: 
        - Other HTTP error codes (e.g., 404 Not Found).
        - Network failures.
    */
});