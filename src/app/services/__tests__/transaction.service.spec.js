/*
Test Documentation:
- Test Name: TransactionService - getAllTransactions - returns all transactions
- Purpose: Validates retrieval of all transactions across all cards
- Scenario: Given transactions exist, when getAllTransactions is called, then returns promise resolving to all transactions
- Expected Result: Promise resolves with array of 15 transactions

- Test Name: TransactionService - getAllTransactions - returns transactions with correct structure
- Purpose: Validates transaction data structure
- Scenario: Given transactions exist, when getAllTransactions is called, then each transaction contains required fields
- Expected Result: Each transaction has transactionId, cardId, date, merchant, amount, category, description, status

- Test Name: TransactionService - getTransactions - returns all transactions when no cardId provided
- Purpose: Validates default behavior without filter
- Scenario: Given no cardId parameter, when getTransactions is called, then returns all transactions
- Expected Result: Promise resolves with all 15 transactions

- Test Name: TransactionService - getTransactions - filters by cardId
- Purpose: Validates filtering transactions by specific card
- Scenario: Given valid cardId, when getTransactions is called with cardId, then returns only transactions for that card
- Expected Result: Promise resolves with filtered transactions matching cardId

- Test Name: TransactionService - getTransactions - returns empty array for non-existent cardId
- Purpose: Validates handling of invalid cardId
- Scenario: Given non-existent cardId, when getTransactions is called, then returns empty array
- Expected Result: Promise resolves with empty array

- Test Name: TransactionService - getTransactions - returns correct transaction count for CC001
- Purpose: Validates filtering accuracy
- Scenario: Given cardId 'CC001', when getTransactions is called, then returns correct number of CC001 transactions
- Expected Result: Returns 6 transactions for CC001

- Test Name: TransactionService - transaction categories - validates all 9 categories present
- Purpose: Validates transaction categorization
- Scenario: Given all transactions, when getAllTransactions is called, then transactions span all 9 required categories
- Expected Result: Transactions include Food & Dining, Fuel, Shopping, Travel, Entertainment, Utilities, Healthcare, Education, Miscellaneous

Coverage Report:
- Functions tested: getAllTransactions, getTransactions
- Scenarios covered: retrieve all, filter by cardId, empty results, data structure validation, category coverage
- Uncovered scenarios: network errors, pagination (not implemented), date range filtering (not implemented)
*/

describe('TransactionService', function() {
  'use strict';
  
  beforeEach(module('creditCardApp'));
  
  var TransactionService, $rootScope;
  
  beforeEach(inject(function(_TransactionService_, _$rootScope_) {
    TransactionService = _TransactionService_;
    $rootScope = _$rootScope_;
  }));
  
  describe('getAllTransactions', function() {
    it('should return all transactions', function(done) {
      TransactionService.getAllTransactions().then(function(transactions) {
        expect(transactions).toBeDefined();
        expect(transactions.length).toBe(15);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return transactions with correct structure', function(done) {
      TransactionService.getAllTransactions().then(function(transactions) {
        var txn = transactions[0];
        expect(txn.transactionId).toBeDefined();
        expect(txn.cardId).toBeDefined();
        expect(txn.date).toBeDefined();
        expect(txn.merchant).toBeDefined();
        expect(txn.amount).toBeDefined();
        expect(txn.category).toBeDefined();
        expect(txn.description).toBeDefined();
        expect(txn.status).toBeDefined();
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return transactions with all 9 categories', function(done) {
      TransactionService.getAllTransactions().then(function(transactions) {
        var categories = transactions.map(function(t) { return t.category; });
        var uniqueCategories = categories.filter(function(value, index, self) {
          return self.indexOf(value) === index;
        });
        expect(uniqueCategories.length).toBeGreaterThanOrEqual(9);
        expect(uniqueCategories).toContain('Food & Dining');
        expect(uniqueCategories).toContain('Fuel');
        expect(uniqueCategories).toContain('Shopping');
        expect(uniqueCategories).toContain('Travel');
        expect(uniqueCategories).toContain('Entertainment');
        expect(uniqueCategories).toContain('Utilities');
        expect(uniqueCategories).toContain('Healthcare');
        expect(uniqueCategories).toContain('Education');
        expect(uniqueCategories).toContain('Miscellaneous');
        done();
      });
      $rootScope.$digest();
    });
  });
  
  describe('getTransactions', function() {
    it('should return all transactions when no cardId provided', function(done) {
      TransactionService.getTransactions().then(function(transactions) {
        expect(transactions.length).toBe(15);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should filter transactions by cardId', function(done) {
      TransactionService.getTransactions('CC001').then(function(transactions) {
        expect(transactions.length).toBeGreaterThan(0);
        transactions.forEach(function(txn) {
          expect(txn.cardId).toBe('CC001');
        });
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return empty array for non-existent cardId', function(done) {
      TransactionService.getTransactions('INVALID').then(function(transactions) {
        expect(transactions.length).toBe(0);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return correct transaction count for CC001', function(done) {
      TransactionService.getTransactions('CC001').then(function(transactions) {
        expect(transactions.length).toBe(6);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return correct transaction count for CC002', function(done) {
      TransactionService.getTransactions('CC002').then(function(transactions) {
        expect(transactions.length).toBe(5);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return correct transaction count for CC003', function(done) {
      TransactionService.getTransactions('CC003').then(function(transactions) {
        expect(transactions.length).toBe(4);
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return transactions with valid dates', function(done) {
      TransactionService.getTransactions('CC001').then(function(transactions) {
        transactions.forEach(function(txn) {
          expect(txn.date instanceof Date).toBe(true);
          expect(isNaN(txn.date.getTime())).toBe(false);
        });
        done();
      });
      $rootScope.$digest();
    });
    
    it('should return transactions with positive amounts', function(done) {
      TransactionService.getAllTransactions().then(function(transactions) {
        transactions.forEach(function(txn) {
          expect(txn.amount).toBeGreaterThan(0);
        });
        done();
      });
      $rootScope.$digest();
    });
  });
});