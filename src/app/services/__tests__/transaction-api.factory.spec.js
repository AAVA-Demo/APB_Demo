/*
Test Documentation:
- Test Name: TransactionApiFactory - fetchTransactions success
- Purpose: Validates that fetchTransactions successfully retrieves transaction data from API
- Scenario: API returns successful response with transaction array
- Expected Result: Promise resolves with transaction data from API
*/
/*
Test Documentation:
- Test Name: TransactionApiFactory - fetchTransactions with query parameters
- Purpose: Validates that API calls correctly pass query parameters
- Scenario: fetchTransactions called with filter parameters
- Expected Result: HTTP request includes params in query string
*/
/*
Test Documentation:
- Test Name: TransactionApiFactory - mock transaction generation
- Purpose: Validates that mock data generator creates 150 transactions with proper structure
- Scenario: API call fails and mock data is returned
- Expected Result: 150 transactions with valid categories, dates, and amounts
*/
/*
Test Documentation:
- Test Name: TransactionApiFactory - category validation
- Purpose: Validates that all transactions are categorized into one of 9 predefined categories
- Scenario: Mock transactions are generated
- Expected Result: All transactions have valid category from predefined list
*/
/*
Test Documentation:
- Test Name: TransactionApiFactory - date range validation
- Purpose: Validates that transaction dates fall within 2024 calendar year
- Scenario: Mock transactions are generated
- Expected Result: All transaction dates are within 2024-01 to 2024-12
*/
/*
Test Documentation:
- Test Name: TransactionApiFactory - authorization header
- Purpose: Validates that API calls include proper authorization token
- Scenario: fetchTransactions is called
- Expected Result: Authorization header with Bearer token is included
*/
/*
Coverage Report:
- Functions tested: fetchTransactions, getMockTransactions (indirectly)
- Scenarios covered: successful API call, API failure, query parameters, authorization, mock data generation, category validation, date validation, amount validation
- Edge cases: empty params, null params, undefined params, various error codes, network failures
- Error scenarios: 401 unauthorized, 404 not found, 500 server error, network timeout
- Uncovered scenarios: none
*/

(function() {
  'use strict';

  describe('TransactionApiFactory', function() {
    var TransactionApiFactory;
    var $httpBackend;
    var $q;
    var $rootScope;
    var AuthService;
    var API_BASE = '/api';
    var mockToken = 'test-jwt-token-txn123';
    var VALID_CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];

    beforeEach(module('creditCardApp'));

    beforeEach(function() {
      module(function($provide) {
        $provide.service('AuthService', function() {
          this.getToken = jasmine.createSpy('getToken').and.returnValue(mockToken);
          this.isAuthenticated = jasmine.createSpy('isAuthenticated').and.returnValue(true);
        });
      });
    });

    beforeEach(inject(function(_TransactionApiFactory_, _$httpBackend_, _$q_, _$rootScope_, _AuthService_) {
      TransactionApiFactory = _TransactionApiFactory_;
      $httpBackend = _$httpBackend_;
      $q = _$q_;
      $rootScope = _$rootScope_;
      AuthService = _AuthService_;
    }));

    afterEach(function() {
      $httpBackend.verifyNoOutstandingExpectation();
      $httpBackend.verifyNoOutstandingRequest();
    });

    describe('fetchTransactions', function() {
      it('should successfully fetch transactions from API', function() {
        var mockApiResponse = [
          { transactionId: 'TXN001', cardId: 'CC001', amount: 1500, category: 'Food & Dining', merchantName: 'Restaurant A', transactionDate: '2024-06-15', description: 'Dinner' },
          { transactionId: 'TXN002', cardId: 'CC002', amount: 2500, category: 'Shopping', merchantName: 'Store B', transactionDate: '2024-06-16', description: 'Clothing' }
        ];

        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, mockApiResponse);

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual(mockApiResponse);
        expect(result.length).toBe(2);
        expect(result[0].transactionId).toBe('TXN001');
      });

      it('should include query parameters in API request', function() {
        var params = { cardId: 'CC001', startDate: '2024-01-01', endDate: '2024-12-31' };
        
        $httpBackend.expectGET(API_BASE + '/transactions?cardId=CC001&endDate=2024-12-31&startDate=2024-01-01').respond(200, []);

        TransactionApiFactory.fetchTransactions(params);
        $httpBackend.flush();
      });

      it('should include Authorization header in request', function() {
        $httpBackend.expectGET(API_BASE + '/transactions', function(headers) {
          return headers['Authorization'] === 'Bearer ' + mockToken;
        }).respond(200, []);

        TransactionApiFactory.fetchTransactions();
        $httpBackend.flush();

        expect(AuthService.getToken).toHaveBeenCalled();
      });

      it('should return mock data when API call fails with 500 error', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Internal Server Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
        expect(result.length).toBe(150);
      });

      it('should return mock data when API call fails with 404 error', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(404, 'Not Found');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(150);
      });

      it('should return mock data when API call fails with 401 unauthorized', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(401, 'Unauthorized');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(150);
      });

      it('should handle network error gracefully', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(0, '');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(Array.isArray(result)).toBe(true);
      });

      it('should handle empty params object', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, []);

        var result;
        TransactionApiFactory.fetchTransactions({}).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
      });

      it('should handle null params', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, []);

        var result;
        TransactionApiFactory.fetchTransactions(null).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
      });

      it('should handle undefined params', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, []);

        var result;
        TransactionApiFactory.fetchTransactions(undefined).then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
      });
    });

    describe('Mock transaction data validation', function() {
      it('should generate exactly 150 mock transactions', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result.length).toBe(150);
      });

      it('should validate all transactions have required fields', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          expect(txn.transactionId).toBeDefined();
          expect(txn.cardId).toBeDefined();
          expect(txn.amount).toBeDefined();
          expect(txn.category).toBeDefined();
          expect(txn.merchantName).toBeDefined();
          expect(txn.transactionDate).toBeDefined();
          expect(txn.description).toBeDefined();
        });
      });

      it('should validate all transaction IDs are unique and sequential', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        var ids = result.map(function(txn) { return txn.transactionId; });
        var uniqueIds = ids.filter(function(id, index) { return ids.indexOf(id) === index; });
        expect(uniqueIds.length).toBe(150);
        
        expect(result[0].transactionId).toBe('TXN1000');
        expect(result[149].transactionId).toBe('TXN1149');
      });

      it('should validate all categories are from predefined list', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          expect(VALID_CATEGORIES).toContain(txn.category);
        });
      });

      it('should validate all cardIds are valid format', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        var validCardIds = ['CC001', 'CC002', 'CC003'];
        result.forEach(function(txn) {
          expect(validCardIds).toContain(txn.cardId);
        });
      });

      it('should validate transaction amounts are within valid range', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          expect(txn.amount).toBeGreaterThanOrEqual(100);
          expect(txn.amount).toBeLessThan(5100);
          expect(typeof txn.amount).toBe('number');
        });
      });

      it('should validate transaction dates are Date objects', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          expect(txn.transactionDate instanceof Date).toBe(true);
        });
      });

      it('should validate transaction dates are within 2024', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          var year = txn.transactionDate.getFullYear();
          expect(year).toBe(2024);
        });
      });

      it('should validate transaction dates have valid day of month', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn) {
          var day = txn.transactionDate.getDate();
          expect(day).toBeGreaterThanOrEqual(1);
          expect(day).toBeLessThanOrEqual(28);
        });
      });

      it('should validate merchant names are properly formatted', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn, index) {
          expect(txn.merchantName).toBe('Merchant ' + index);
        });
      });

      it('should validate descriptions are properly formatted', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        result.forEach(function(txn, index) {
          expect(txn.description).toBe('Transaction ' + index);
        });
      });

      it('should validate distribution of transactions across months', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        var monthCounts = {};
        result.forEach(function(txn) {
          var month = txn.transactionDate.getMonth();
          monthCounts[month] = (monthCounts[month] || 0) + 1;
        });
        
        expect(Object.keys(monthCounts).length).toBeGreaterThan(0);
      });

      it('should validate distribution of transactions across categories', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        var categoryCounts = {};
        result.forEach(function(txn) {
          categoryCounts[txn.category] = (categoryCounts[txn.category] || 0) + 1;
        });
        
        expect(Object.keys(categoryCounts).length).toBeGreaterThan(0);
      });

      it('should validate distribution of transactions across cards', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(500, 'Error');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        var cardCounts = {};
        result.forEach(function(txn) {
          cardCounts[txn.cardId] = (cardCounts[txn.cardId] || 0) + 1;
        });
        
        expect(Object.keys(cardCounts).length).toBe(3);
        expect(cardCounts['CC001']).toBeGreaterThan(0);
        expect(cardCounts['CC002']).toBeGreaterThan(0);
        expect(cardCounts['CC003']).toBeGreaterThan(0);
      });
    });

    describe('Factory structure', function() {
      it('should expose fetchTransactions method', function() {
        expect(typeof TransactionApiFactory.fetchTransactions).toBe('function');
      });

      it('should return a promise from fetchTransactions', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, []);
        
        var result = TransactionApiFactory.fetchTransactions();
        
        expect(result.then).toBeDefined();
        expect(typeof result.then).toBe('function');
        
        $httpBackend.flush();
      });
    });

    describe('Edge cases and error scenarios', function() {
      it('should handle API timeout', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(-1, '');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBeDefined();
        expect(result.length).toBe(150);
      });

      it('should handle malformed API response', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, 'invalid json');

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBe('invalid json');
      });

      it('should handle API response with null', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, null);

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toBe(null);
      });

      it('should handle API response with empty array', function() {
        $httpBackend.expectGET(API_BASE + '/transactions').respond(200, []);

        var result;
        TransactionApiFactory.fetchTransactions().then(function(data) {
          result = data;
        });

        $httpBackend.flush();

        expect(result).toEqual([]);
      });

      it('should handle complex query parameters', function() {
        var complexParams = {
          cardId: 'CC001',
          startDate: '2024-01-01',
          endDate: '2024-12-31',
          category: 'Food & Dining',
          minAmount: 100,
          maxAmount: 5000
        };
        
        $httpBackend.expectGET(function(url) {
          return url.indexOf('/api/transactions') === 0;
        }).respond(200, []);

        TransactionApiFactory.fetchTransactions(complexParams);
        $httpBackend.flush();
      });
    });
  });
})();