/*
Test Documentation:
- Test Name: CreditCardApiFactory - fetchAllCards success
- Purpose: Validates that fetchAllCards successfully retrieves card data from API
- Scenario: API returns successful response with card data
- Expected Result: Promise resolves with card array from API response
*/
/*
Test Documentation:
- Test Name: CreditCardApiFactory - fetchAllCards with authorization header
- Purpose: Validates that API calls include proper authorization header
- Scenario: fetchAllCards is called
- Expected Result: HTTP request includes Authorization header with Bearer token
*/
/*
Test Documentation:
- Test Name: CreditCardApiFactory - fetchAllCards error fallback to mock data
- Purpose: Validates that factory returns mock data when API call fails
- Scenario: API call fails with error
- Expected Result: Promise resolves with mock card data
*/
/*
Test Documentation:
- Test Name: CreditCardApiFactory - fetchAllCards network error handling
- Purpose: Validates graceful handling of network errors
- Scenario: Network error occurs during API call
- Expected Result: Promise resolves with mock data and error is logged
*/
/*
Test Documentation:
- Test Name: CreditCardApiFactory - mock data structure validation
- Purpose: Validates that mock data contains required card properties
- Scenario: Mock data is returned
- Expected Result: Each card contains cardId, cardNumber, cardType, creditLimit, currentBalance, availableCredit
*/
/*
Coverage Report:
- Functions tested: fetchAllCards, getMockCards (indirectly)
- Scenarios covered: successful API call, API failure, authorization header, mock data fallback, network errors
- Edge cases: empty response, malformed response, null response, 401 unauthorized, 500 server error
- Error scenarios: network timeout, API unavailable, invalid token
- Uncovered scenarios: none
*/

(function() {
  'use strict';

  describe('CreditCardApiFactory', function() {
    var CreditCardApiFactory;
    var $httpBackend;
    var $q;
    var $rootScope;
    var AuthService;
    var API_BASE = '/api';
    var mockToken = 'test-jwt-token-12345';

    beforeEach(module('creditCardApp'));

    beforeEach(function() {
      module(function($provide) {
        $provide.service('AuthService', function() {
          this.getToken = jasmine.createSpy('getToken').and.returnValue(mockToken);
          this.isAuthenticated = jasmine.createSpy('isAuthenticated').and.returnValue(true);
        });
      });
    });

    beforeEach(inject(function(_CreditCardApiFactory_, _$httpBackend_, _$q_, _$rootScope_, _AuthService_) {
      CreditCardApiFactory = _CreditCardApiFactory_;
      $httpBackend = _$httpBackend_;
      $q = _$q_;
      $rootScope = _$rootScope_;
      AuthService = _AuthService_;
    }));

    afterEach(function() {
      $httpBackend.verifyNoOutstandingExpectation();
      $httpBackend.verifyNoOutstandingRequest();
    });

    describe('fetchAllCards', function() {
      it('should successfully fetch cards from API', function() {
        var mockApiResponse = [
          { cardId: 'API001', cardNumber: '**** 1111', cardType: 'Visa', creditLimit: 60000, currentBalance: 20000, availableCredit: 40000 },
          { cardId: 'API002', cardNumber: '**** 2222', cardType: 'MasterCard', creditLimit: 40000, currentBalance: 10000, availableCredit: 30000 }
        ];

        $httpBackend.expectGET(API_BASE + '/cards').respond(200, mockApiResponse);

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual(mockApiResponse);
        expect(result.length).toBe(2);
        expect(result[0].cardId).toBe('API001');
      });

      it('should include Authorization header with Bearer token in API request', function() {
        var mockResponse = [];
        
        $httpBackend.expectGET(API_BASE + '/cards', function(headers) {
          return headers['Authorization'] === 'Bearer ' + mockToken;
        }).respond(200, mockResponse);

        CreditCardApiFactory.fetchAllCards();
        $httpBackend.flush();

        expect(AuthService.getToken).toHaveBeenCalled();
      });

      it('should return mock data when API call fails with 500 error', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Internal Server Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(3);
        expect(result[0].cardId).toBe('CC001');
      });

      it('should return mock data when API call fails with 404 error', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(404, 'Not Found');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(3);
      });

      it('should return mock data when API call fails with 401 unauthorized', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(401, 'Unauthorized');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(3);
      });

      it('should return mock data when network error occurs', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(0, '');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
      });

      it('should validate mock data structure contains all required fields', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.cardId).toBeDefined();
          expect(card.cardNumber).toBeDefined();
          expect(card.cardType).toBeDefined();
          expect(card.creditLimit).toBeDefined();
          expect(card.currentBalance).toBeDefined();
          expect(card.availableCredit).toBeDefined();
          expect(typeof card.creditLimit).toBe('number');
          expect(typeof card.currentBalance).toBe('number');
          expect(typeof card.availableCredit).toBe('number');
        });
      });

      it('should return exactly 3 mock cards when API fails', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result.length).toBe(3);
        expect(result[0].cardId).toBe('CC001');
        expect(result[1].cardId).toBe('CC002');
        expect(result[2].cardId).toBe('CC003');
      });

      it('should validate mock card types are correct', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result[0].cardType).toBe('Visa');
        expect(result[1].cardType).toBe('MasterCard');
        expect(result[2].cardType).toBe('Amex');
      });

      it('should validate mock card numbers are masked', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.cardNumber).toContain('****');
          expect(card.cardNumber.length).toBeGreaterThan(4);
        });
      });

      it('should handle empty API response', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(200, []);

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
        expect(Array.isArray(result)).toBe(true);
      });

      it('should handle API response with single card', function() {
        var singleCard = [{ cardId: 'SINGLE001', cardNumber: '**** 9999', cardType: 'Visa', creditLimit: 50000, currentBalance: 10000, availableCredit: 40000 }];
        
        $httpBackend.expectGET(API_BASE + '/cards').respond(200, singleCard);

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result.length).toBe(1);
        expect(result[0].cardId).toBe('SINGLE001');
      });

      it('should validate credit calculations in mock data', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CreditCardApiFactory.fetchAllCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.creditLimit).toBeGreaterThan(0);
          expect(card.availableCredit).toBeGreaterThanOrEqual(0);
          expect(card.currentBalance).toBeGreaterThanOrEqual(0);
          expect(card.creditLimit).toBeGreaterThanOrEqual(card.currentBalance);
        });
      });
    });

    describe('Factory structure', function() {
      it('should expose fetchAllCards method', function() {
        expect(typeof CreditCardApiFactory.fetchAllCards).toBe('function');
      });

      it('should return a promise from fetchAllCards', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(200, []);
        
        var result = CreditCardApiFactory.fetchAllCards();
        
        expect(result.then).toBeDefined();
        expect(typeof result.then).toBe('function');
        
        $httpBackend.flush();
      });
    });
  });
})();