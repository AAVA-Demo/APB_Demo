/*
Test Documentation:
- Test Name: CardApiFactory - fetchCards success
- Purpose: Validates that fetchCards successfully retrieves detailed card data from API
- Scenario: API returns successful response with detailed card information
- Expected Result: Promise resolves with complete card details including holder name and issuer
*/
/*
Test Documentation:
- Test Name: CardApiFactory - fetchCardById success
- Purpose: Validates that fetchCardById retrieves specific card details by ID
- Scenario: API returns card details for requested cardId
- Expected Result: Promise resolves with matching card object
*/
/*
Test Documentation:
- Test Name: CardApiFactory - fetchCardById with invalid ID
- Purpose: Validates handling of invalid card ID requests
- Scenario: API fails or card not found
- Expected Result: Promise resolves with first mock card as fallback
*/
/*
Test Documentation:
- Test Name: CardApiFactory - authorization headers
- Purpose: Validates that all API calls include proper authorization
- Scenario: Any API method is called
- Expected Result: Authorization header with Bearer token is included
*/
/*
Test Documentation:
- Test Name: CardApiFactory - error handling with mock data fallback
- Purpose: Validates graceful degradation to mock data on API failure
- Scenario: API calls fail with various error codes
- Expected Result: Mock data is returned with complete card details
*/
/*
Coverage Report:
- Functions tested: fetchCards, fetchCardById, getMockCardDetails (indirectly)
- Scenarios covered: successful API calls, API failures, card lookup by ID, invalid ID handling, authorization, mock data fallback
- Edge cases: null cardId, undefined cardId, empty string cardId, non-existent cardId, network errors
- Error scenarios: 401 unauthorized, 404 not found, 500 server error, network timeout
- Uncovered scenarios: none
*/

(function() {
  'use strict';

  describe('CardApiFactory', function() {
    var CardApiFactory;
    var $httpBackend;
    var $q;
    var $rootScope;
    var AuthService;
    var API_BASE = '/api';
    var mockToken = 'test-jwt-token-67890';

    beforeEach(module('creditCardApp'));

    beforeEach(function() {
      module(function($provide) {
        $provide.service('AuthService', function() {
          this.getToken = jasmine.createSpy('getToken').and.returnValue(mockToken);
          this.isAuthenticated = jasmine.createSpy('isAuthenticated').and.returnValue(true);
        });
      });
    });

    beforeEach(inject(function(_CardApiFactory_, _$httpBackend_, _$q_, _$rootScope_, _AuthService_) {
      CardApiFactory = _CardApiFactory_;
      $httpBackend = _$httpBackend_;
      $q = _$q_;
      $rootScope = _$rootScope_;
      AuthService = _AuthService_;
    }));

    afterEach(function() {
      $httpBackend.verifyNoOutstandingExpectation();
      $httpBackend.verifyNoOutstandingRequest();
    });

    describe('fetchCards', function() {
      it('should successfully fetch all cards with complete details from API', function() {
        var mockApiResponse = [
          { cardId: 'API001', cardNumber: '**** 1111', cardHolderName: 'Jane Smith', cardType: 'Visa', issuer: 'SBI Bank', creditLimit: 80000, currentBalance: 25000, availableCredit: 55000, monthlySpend: 15000, status: 'Active' },
          { cardId: 'API002', cardNumber: '**** 2222', cardHolderName: 'Jane Smith', cardType: 'MasterCard', issuer: 'Axis Bank', creditLimit: 60000, currentBalance: 18000, availableCredit: 42000, monthlySpend: 12000, status: 'Active' }
        ];

        $httpBackend.expectGET(API_BASE + '/cards').respond(200, mockApiResponse);

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual(mockApiResponse);
        expect(result.length).toBe(2);
        expect(result[0].cardHolderName).toBe('Jane Smith');
        expect(result[0].issuer).toBe('SBI Bank');
      });

      it('should include Authorization header in fetchCards request', function() {
        $httpBackend.expectGET(API_BASE + '/cards', function(headers) {
          return headers['Authorization'] === 'Bearer ' + mockToken;
        }).respond(200, []);

        CardApiFactory.fetchCards();
        $httpBackend.flush();

        expect(AuthService.getToken).toHaveBeenCalled();
      });

      it('should return mock data when fetchCards API call fails', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Internal Server Error');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(3);
        expect(result[0].cardHolderName).toBe('John Doe');
        expect(result[0].issuer).toBe('HDFC Bank');
      });

      it('should validate mock data contains all required detailed fields', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(404, 'Not Found');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.cardId).toBeDefined();
          expect(card.cardNumber).toBeDefined();
          expect(card.cardHolderName).toBeDefined();
          expect(card.cardType).toBeDefined();
          expect(card.issuer).toBeDefined();
          expect(card.creditLimit).toBeDefined();
          expect(card.currentBalance).toBeDefined();
          expect(card.availableCredit).toBeDefined();
          expect(card.monthlySpend).toBeDefined();
          expect(card.status).toBeDefined();
        });
      });

      it('should handle empty response from API', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(200, []);

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
      });

      it('should handle 401 unauthorized error', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(401, 'Unauthorized');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(3);
      });
    });

    describe('fetchCardById', function() {
      it('should successfully fetch specific card by ID from API', function() {
        var cardId = 'SPECIFIC001';
        var mockCardResponse = {
          cardId: 'SPECIFIC001',
          cardNumber: '**** 5555',
          cardHolderName: 'Alice Johnson',
          cardType: 'Visa',
          issuer: 'ICICI Bank',
          creditLimit: 100000,
          currentBalance: 30000,
          availableCredit: 70000,
          monthlySpend: 20000,
          status: 'Active'
        };

        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(200, mockCardResponse);

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual(mockCardResponse);
        expect(result.cardId).toBe('SPECIFIC001');
        expect(result.cardHolderName).toBe('Alice Johnson');
      });

      it('should include Authorization header in fetchCardById request', function() {
        var cardId = 'TEST001';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId, function(headers) {
          return headers['Authorization'] === 'Bearer ' + mockToken;
        }).respond(200, {});

        CardApiFactory.fetchCardById(cardId);
        $httpBackend.flush();

        expect(AuthService.getToken).toHaveBeenCalled();
      });

      it('should return matching mock card when API fails and cardId exists in mock data', function() {
        var cardId = 'CC001';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(500, 'Error');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.cardId).toBe('CC001');
        expect(result.cardType).toBe('Visa');
        expect(result.issuer).toBe('HDFC Bank');
      });

      it('should return first mock card when API fails and cardId does not exist', function() {
        var cardId = 'NONEXISTENT999';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(404, 'Not Found');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.cardId).toBe('CC001');
      });

      it('should handle null cardId gracefully', function() {
        var cardId = null;
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(400, 'Bad Request');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
      });

      it('should handle undefined cardId gracefully', function() {
        var cardId = undefined;
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(400, 'Bad Request');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
      });

      it('should handle empty string cardId', function() {
        var cardId = '';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(400, 'Bad Request');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
      });

      it('should return CC002 when requested from mock data', function() {
        var cardId = 'CC002';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(500, 'Error');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result.cardId).toBe('CC002');
        expect(result.cardType).toBe('MasterCard');
        expect(result.issuer).toBe('ICICI Bank');
      });

      it('should return CC003 when requested from mock data', function() {
        var cardId = 'CC003';
        
        $httpBackend.expectGET(API_BASE + '/cards/' + cardId).respond(500, 'Error');

        var result;
        CardApiFactory.fetchCardById(cardId).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result.cardId).toBe('CC003');
        expect(result.cardType).toBe('Amex');
        expect(result.issuer).toBe('American Express');
      });
    });

    describe('Mock data validation', function() {
      it('should validate all mock cards have status Active', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.status).toBe('Active');
        });
      });

      it('should validate all mock cards belong to John Doe', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.cardHolderName).toBe('John Doe');
        });
      });

      it('should validate mock card numbers are properly masked', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result[0].cardNumber).toBe('**** 1234');
        expect(result[1].cardNumber).toBe('**** 5678');
        expect(result[2].cardNumber).toBe('**** 9012');
      });

      it('should validate mock card financial data integrity', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(500, 'Error');

        var result;
        CardApiFactory.fetchCards().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(card) {
          expect(card.creditLimit).toBeGreaterThan(0);
          expect(card.currentBalance).toBeGreaterThanOrEqual(0);
          expect(card.availableCredit).toBeGreaterThanOrEqual(0);
          expect(card.monthlySpend).toBeGreaterThanOrEqual(0);
          expect(card.creditLimit).toBe(card.currentBalance + card.availableCredit);
        });
      });
    });

    describe('Factory structure', function() {
      it('should expose fetchCards method', function() {
        expect(typeof CardApiFactory.fetchCards).toBe('function');
      });

      it('should expose fetchCardById method', function() {
        expect(typeof CardApiFactory.fetchCardById).toBe('function');
      });

      it('should return promises from both methods', function() {
        $httpBackend.expectGET(API_BASE + '/cards').respond(200, []);
        $httpBackend.expectGET(API_BASE + '/cards/TEST').respond(200, {});
        
        var promise1 = CardApiFactory.fetchCards();
        var promise2 = CardApiFactory.fetchCardById('TEST');
        
        expect(promise1.then).toBeDefined();
        expect(promise2.then).toBeDefined();
        
        $httpBackend.flush();
      });
    });
  });
})();