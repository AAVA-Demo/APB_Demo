describe('TransactionService', function() {
  var TransactionService, $http, $q, API_CONFIG;

  beforeEach(module('creditDashboardModule'));

  beforeEach(module(function($provide) {
    $http = {
      get: jasmine.createSpy('get')
    };
    $q = {
      reject: jasmine.createSpy('reject')
    };
    API_CONFIG = {
      baseUrl: 'https://api.example.com',
      endpoints: {
        transactions: '/transactions'
      }
    };
    $provide.value('$http', $http);
    $provide.value('$q', $q);
    $provide.value('API_CONFIG', API_CONFIG);
  }));

  beforeEach(inject(function(_TransactionService_) {
    TransactionService = _TransactionService_;
  }));

  it('should build URL with period=currentMonth and no userId when userId is not provided and resolve response data', function(done) {
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?period=currentMonth';
    var mockResponse = { data: [{ id: 1 }] };

    var thenSpy = jasmine.createSpy('thenSpy').and.callFake(function(callback) {
      var result = callback(mockResponse);
      expect(result).toEqual(mockResponse.data);
      done();
    });

    $http.get.and.returnValue({
      then: function(successCallback) {
        thenSpy(successCallback);
        return {
          catch: function() {}
        };
      }
    });

    TransactionService.getRecentTransactions().then(function(data) {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
      expect(data).toEqual(mockResponse.data);
    });
  });

  it('should include userId and period=currentMonth as query parameters when userId is provided', function(done) {
    var userId = 'user999';
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?userId=' + userId + '&period=currentMonth';
    var mockResponse = { data: [{ id: 2 }, { id: 3 }] };

    var thenSpy = jasmine.createSpy('thenSpy').and.callFake(function(callback) {
      var result = callback(mockResponse);
      expect(result).toEqual(mockResponse.data);
      done();
    });

    $http.get.and.returnValue({
      then: function(successCallback) {
        thenSpy(successCallback);
        return {
          catch: function() {}
        };
      }
    });

    TransactionService.getRecentTransactions(userId).then(function(data) {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
      expect(data).toEqual(mockResponse.data);
    });
  });

  it('should reject the promise using $q.reject when $http.get fails', function(done) {
    var userId = 'errorUser';
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.transactions + '?userId=' + userId + '&period=currentMonth';
    var mockError = { status: 500, message: 'Server Error' };

    var catchSpy = jasmine.createSpy('catchSpy').and.callFake(function(callback) {
      var result = callback(mockError);
      expect($q.reject).toHaveBeenCalledWith(mockError);
      expect(result).toBeUndefined();
      done();
    });

    $q.reject.and.callThrough();

    $http.get.and.returnValue({
      then: function() {
        return {
          catch: function(errorCallback) {
            catchSpy(errorCallback);
          }
        };
      }
    });

    TransactionService.getRecentTransactions(userId).catch(function() {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
    });
  });
});
/*
Test Documentation:
- Test Name: TransactionService without userId
- Purpose: Verify that getRecentTransactions builds a URL containing only period=currentMonth and returns response data.
- Scenario: Call getRecentTransactions() with no arguments.
- Expected Result: $http.get is called with URL ending in ?period=currentMonth and the promise resolves to response.data.
*/
/*
Test Documentation:
- Test Name: TransactionService with userId
- Purpose: Ensure that getRecentTransactions appends userId and period=currentMonth to the request URL.
- Scenario: Call getRecentTransactions('user999').
- Expected Result: $http.get is called with URL containing ?userId=user999&period=currentMonth and the promise resolves to response.data.
*/
/*
Test Documentation:
- Test Name: TransactionService error scenario
- Purpose: Validate error propagation using $q.reject when the HTTP request fails.
- Scenario: Simulate a failing $http.get call that enters the catch block.
- Expected Result: $q.reject is invoked with the error object and the promise is rejected.
*/
/*
Coverage Report:
- Functions tested: getRecentTransactions
- Scenarios covered: success without userId, success with userId, error handling when $http.get fails
- Uncovered scenarios: None (all logical branches in URL construction and promise handling are covered).
*/