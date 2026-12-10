/*
Test Documentation:
- Test Name: AnalyticsService - processCategorySpend - valid transactions
- Purpose: Validates category-wise spending aggregation
- Scenario: Given transactions with multiple categories, when processCategorySpend is called, then returns aggregated spending by category
- Expected Result: Returns array of objects with category and totalAmount

- Test Name: AnalyticsService - processCategorySpend - empty transactions
- Purpose: Validates handling of empty transaction array
- Scenario: Given empty transaction array, when processCategorySpend is called, then returns empty array
- Expected Result: Returns empty array

- Test Name: AnalyticsService - processCategorySpend - duplicate categories
- Purpose: Validates aggregation of multiple transactions in same category
- Scenario: Given multiple transactions in same category, when processCategorySpend is called, then sums amounts correctly
- Expected Result: Single category entry with summed total

- Test Name: AnalyticsService - processMonthlyTrend - valid transactions
- Purpose: Validates monthly spending trend calculation
- Scenario: Given transactions spanning multiple months, when processMonthlyTrend is called, then returns monthly aggregated spending sorted by month
- Expected Result: Returns array sorted by month with totalSpend

- Test Name: AnalyticsService - processMonthlyTrend - single month
- Purpose: Validates single month aggregation
- Scenario: Given transactions in single month, when processMonthlyTrend is called, then returns single month entry
- Expected Result: Returns array with one month entry

- Test Name: AnalyticsService - processMonthlyTrend - empty transactions
- Purpose: Validates handling of empty transaction array
- Scenario: Given empty transaction array, when processMonthlyTrend is called, then returns empty array
- Expected Result: Returns empty array

- Test Name: AnalyticsService - processCardSpend - valid transactions and cards
- Purpose: Validates card-wise spending aggregation
- Scenario: Given transactions and cards array, when processCardSpend is called, then returns spending by card with card names
- Expected Result: Returns array with cardId, cardName, and totalSpend

- Test Name: AnalyticsService - processCardSpend - card not found
- Purpose: Validates handling when card not in cards array
- Scenario: Given transaction with cardId not in cards array, when processCardSpend is called, then uses cardId as cardName
- Expected Result: Returns entry with cardId as cardName

- Test Name: AnalyticsService - processCardSpend - empty transactions
- Purpose: Validates handling of empty transaction array
- Scenario: Given empty transaction array, when processCardSpend is called, then returns empty array
- Expected Result: Returns empty array

Coverage Report:
- Functions tested: processCategorySpend, processMonthlyTrend, processCardSpend
- Scenarios covered: valid data, empty arrays, edge cases (duplicate categories, missing cards, single month)
- Uncovered scenarios: null/undefined inputs (defensive programming could be added)
*/

describe('AnalyticsService', function() {
  'use strict';
  
  beforeEach(module('creditCardApp'));
  
  var AnalyticsService;
  
  beforeEach(inject(function(_AnalyticsService_) {
    AnalyticsService = _AnalyticsService_;
  }));
  
  describe('processCategorySpend', function() {
    it('should aggregate spending by category for valid transactions', function() {
      var transactions = [
        {category: 'Food & Dining', amount: 500},
        {category: 'Fuel', amount: 1200},
        {category: 'Food & Dining', amount: 800}
      ];
      
      var result = AnalyticsService.processCategorySpend(transactions);
      
      expect(result.length).toBe(2);
      var foodEntry = result.find(function(r) { return r.category === 'Food & Dining'; });
      var fuelEntry = result.find(function(r) { return r.category === 'Fuel'; });
      expect(foodEntry.totalAmount).toBe(1300);
      expect(fuelEntry.totalAmount).toBe(1200);
    });
    
    it('should return empty array for empty transactions', function() {
      var result = AnalyticsService.processCategorySpend([]);
      expect(result.length).toBe(0);
    });
    
    it('should correctly sum multiple transactions in same category', function() {
      var transactions = [
        {category: 'Shopping', amount: 1000},
        {category: 'Shopping', amount: 2000},
        {category: 'Shopping', amount: 1500}
      ];
      
      var result = AnalyticsService.processCategorySpend(transactions);
      
      expect(result.length).toBe(1);
      expect(result[0].category).toBe('Shopping');
      expect(result[0].totalAmount).toBe(4500);
    });
  });
  
  describe('processMonthlyTrend', function() {
    it('should aggregate spending by month and sort chronologically', function() {
      var transactions = [
        {date: new Date('2026-12-05'), amount: 1000},
        {date: new Date('2026-11-15'), amount: 2000},
        {date: new Date('2026-12-20'), amount: 1500},
        {date: new Date('2026-10-10'), amount: 800}
      ];
      
      var result = AnalyticsService.processMonthlyTrend(transactions);
      
      expect(result.length).toBe(3);
      expect(result[0].month).toBe('2026-10');
      expect(result[0].totalSpend).toBe(800);
      expect(result[1].month).toBe('2026-11');
      expect(result[1].totalSpend).toBe(2000);
      expect(result[2].month).toBe('2026-12');
      expect(result[2].totalSpend).toBe(2500);
    });
    
    it('should handle single month transactions', function() {
      var transactions = [
        {date: new Date('2026-12-01'), amount: 500},
        {date: new Date('2026-12-15'), amount: 700}
      ];
      
      var result = AnalyticsService.processMonthlyTrend(transactions);
      
      expect(result.length).toBe(1);
      expect(result[0].month).toBe('2026-12');
      expect(result[0].totalSpend).toBe(1200);
    });
    
    it('should return empty array for empty transactions', function() {
      var result = AnalyticsService.processMonthlyTrend([]);
      expect(result.length).toBe(0);
    });
  });
  
  describe('processCardSpend', function() {
    it('should aggregate spending by card with card names', function() {
      var transactions = [
        {cardId: 'CC001', amount: 1000},
        {cardId: 'CC002', amount: 1500},
        {cardId: 'CC001', amount: 500}
      ];
      var cards = [
        {cardId: 'CC001', cardName: 'Platinum Card'},
        {cardId: 'CC002', cardName: 'Gold Card'}
      ];
      
      var result = AnalyticsService.processCardSpend(transactions, cards);
      
      expect(result.length).toBe(2);
      var cc001 = result.find(function(r) { return r.cardId === 'CC001'; });
      var cc002 = result.find(function(r) { return r.cardId === 'CC002'; });
      expect(cc001.cardName).toBe('Platinum Card');
      expect(cc001.totalSpend).toBe(1500);
      expect(cc002.cardName).toBe('Gold Card');
      expect(cc002.totalSpend).toBe(1500);
    });
    
    it('should use cardId as cardName when card not found in cards array', function() {
      var transactions = [
        {cardId: 'CC999', amount: 1000}
      ];
      var cards = [
        {cardId: 'CC001', cardName: 'Platinum Card'}
      ];
      
      var result = AnalyticsService.processCardSpend(transactions, cards);
      
      expect(result.length).toBe(1);
      expect(result[0].cardId).toBe('CC999');
      expect(result[0].cardName).toBe('CC999');
      expect(result[0].totalSpend).toBe(1000);
    });
    
    it('should return empty array for empty transactions', function() {
      var cards = [{cardId: 'CC001', cardName: 'Platinum Card'}];
      var result = AnalyticsService.processCardSpend([], cards);
      expect(result.length).toBe(0);
    });
  });
});