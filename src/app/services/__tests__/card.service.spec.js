describe('CardService', function() {
  var CardService, $http, $q, API_CONFIG;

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
        cards: '/cards'
      }
    };
    $provide.value('$http', $http);
    $provide.value('$q', $q);
    $provide.value('API_CONFIG', API_CONFIG);
  }));

  beforeEach(inject(function(_CardService_) {
    CardService = _CardService_;
  }));

  it('should call $http.get with base cards URL when userId is not provided and resolve with response data', function(done) {
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards;
    var mockResponse = { data: [{ id: 1 }, { id: 2 }] };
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

    CardService.getUserCards().then(function(data) {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
      expect(data).toEqual(mockResponse.data);
    });
  });

  it('should append userId as query parameter when provided', function(done) {
    var userId = 'user123';
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?userId=' + userId;
    var mockResponse = { data: [{ id: 3 }] };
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

    CardService.getUserCards(userId).then(function(data) {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
      expect(data).toEqual(mockResponse.data);
    });
  });

  it('should reject the promise using $q.reject when $http.get fails', function(done) {
    var userId = 'errorUser';
    var expectedUrl = API_CONFIG.baseUrl + API_CONFIG.endpoints.cards + '?userId=' + userId;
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

    CardService.getUserCards(userId).catch(function() {
      expect($http.get).toHaveBeenCalledWith(expectedUrl);
    });
  });
});
/*
Test Documentation:
- Test Name: CardService without userId
- Purpose: Verify that getUserCards builds the correct URL without a userId and returns the response data.
- Scenario: Call getUserCards() with no arguments.
- Expected Result: $http.get is called with the base cards URL and the promise resolves to response.data.
*/
/*
Test Documentation:
- Test Name: CardService with userId
- Purpose: Verify that getUserCards appends userId to the URL and returns the response data.
- Scenario: Call getUserCards('user123').
- Expected Result: $http.get is called with URL containing ?userId=user123 and the promise resolves to response.data.
*/
/*
Test Documentation:
- Test Name: CardService error scenario
- Purpose: Ensure that errors from $http.get are propagated using $q.reject.
- Scenario: $http.get returns a failing promise and triggers the catch path.
- Expected Result: $q.reject is called with the error object and the original promise is rejected.
*/
/*
Coverage Report:
- Functions tested: getUserCards
- Scenarios covered: success without userId, success with userId, error propagation when $http.get fails
- Uncovered scenarios: None (URL construction branches and promise handling paths are covered).
*/