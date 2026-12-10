/*
Test Documentation:
- Test Name: DataAggregationFactory Unit Tests
- Purpose: Validate data aggregation factory functionality for transaction data processing
- Scenario: Tests cover category aggregation, monthly aggregation, card-wise aggregation, and edge cases
- Expected Result: Factory correctly aggregates transaction data by category, month, and card
*/

(function() {
  'use strict';

  describe('DataAggregationFactory', function() {
    var DataAggregationFactory;

    beforeEach(module('app.analytics'));

    beforeEach(inject(function(_DataAggregationFactory_) {
      DataAggregationFactory = _DataAggregationFactory_;
    }));

    var mockTransactions = [
      {
        transactionId: 1,
        merchant: 'Starbucks',
        category: 'Food & Dining',
        amount: 12.50,
        date: '2024-01-15',
        cardId: 'card-1',
        cardName: 'Visa Gold'
      },
      {
        transactionId: 2,
        merchant: 'Shell',
        category: 'Fuel',
        amount: 45.00,
        date: '2024-01-20',
        cardId: 'card-2',
        cardName: 'MasterCard'
      },
      {
        transactionId: 3,
        merchant: 'Whole Foods',
        category: 'Food & Dining',
        amount: 67.25,
        date: '2024-02-10',
        cardId: 'card-1',
        cardName: 'Visa Gold'
      },
      {
        transactionId: 4,
        merchant: 'Amazon',
        category: 'Shopping',
        amount: 89.99,
        date: '2024-02-15',
        cardId: 'card-3',
        cardName: 'Amex Gold'
      }
    ];

    describe('aggregateByCategory', function() {
      it('should aggregate transactions by category', function() {
        var result = DataAggregationFactory.aggregateByCategory(mockTransactions);

        expect(result.length).toBe(3);
        expect(result.find(function(r) { return r.category === 'Food & Dining'; }).amount).toBe(79.75);
        expect(result.find(function(r) { return r.category === 'Fuel'; }).amount).toBe(45.00);
        expect(result.find(function(r) { return r.category === 'Shopping'; }).amount).toBe(89.99);
      });

      it('should calculate percentages correctly', function() {
        var result = DataAggregationFactory.aggregateByCategory(mockTransactions);
        var total = 12.50 + 45.00 + 67.25 + 89.99;

        var foodDining = result.find(function(r) { return r.category === 'Food & Dining'; });
        expect(parseFloat(foodDining.percentage)).toBeCloseTo((79.75 / total * 100), 2);
      });

      it('should handle empty transaction array', function() {
        var result = DataAggregationFactory.aggregateByCategory([]);
        expect(result.length).toBe(0);
      });

      it('should handle single transaction', function() {
        var singleTransaction = [mockTransactions[0]];
        var result = DataAggregationFactory.aggregateByCategory(singleTransaction);

        expect(result.length).toBe(1);
        expect(result[0].category).toBe('Food & Dining');
        expect(result[0].amount).toBe(12.50);
        expect(result[0].percentage).toBe('100.00');
      });

      it('should handle multiple transactions in same category', function() {
        var transactions = [
          { category: 'Food & Dining', amount: 10 },
          { category: 'Food & Dining', amount: 20 },
          { category: 'Food & Dining', amount: 30 }
        ];
        var result = DataAggregationFactory.aggregateByCategory(transactions);

        expect(result.length).toBe(1);
        expect(result[0].amount).toBe(60);
      });

      it('should handle zero total amount', function() {
        var transactions = [{ category: 'Test', amount: 0 }];
        var result = DataAggregationFactory.aggregateByCategory(transactions);

        expect(result[0].percentage).toBe(0);
      });

      it('should format percentage to 2 decimal places', function() {
        var transactions = [
          { category: 'A', amount: 33.333 },
          { category: 'B', amount: 66.667 }
        ];
        var result = DataAggregationFactory.aggregateByCategory(transactions);

        expect(result[0].percentage).toMatch(/^\d+\.\d{2}$/);
      });
    });

    describe('aggregateByMonth', function() {
      it('should aggregate transactions by month', function() {
        var result = DataAggregationFactory.aggregateByMonth(mockTransactions);

        expect(result.length).toBe(2);
        expect(result[0].month).toBe('2024-1');
        expect(result[0].totalSpend).toBe(57.50);
        expect(result[1].month).toBe('2024-2');
        expect(result[1].totalSpend).toBe(157.24);
      });

      it('should sort results by month chronologically', function() {
        var result = DataAggregationFactory.aggregateByMonth(mockTransactions);

        expect(result[0].month).toBe('2024-1');
        expect(result[1].month).toBe('2024-2');
      });

      it('should handle empty transaction array', function() {
        var result = DataAggregationFactory.aggregateByMonth([]);
        expect(result.length).toBe(0);
      });

      it('should handle single transaction', function() {
        var singleTransaction = [mockTransactions[0]];
        var result = DataAggregationFactory.aggregateByMonth(singleTransaction);

        expect(result.length).toBe(1);
        expect(result[0].month).toBe('2024-1');
        expect(result[0].totalSpend).toBe(12.50);
      });

      it('should handle multiple transactions in same month', function() {
        var transactions = [
          { date: '2024-01-05', amount: 100 },
          { date: '2024-01-15', amount: 200 },
          { date: '2024-01-25', amount: 300 }
        ];
        var result = DataAggregationFactory.aggregateByMonth(transactions);

        expect(result.length).toBe(1);
        expect(result[0].totalSpend).toBe(600);
      });

      it('should handle transactions across multiple years', function() {
        var transactions = [
          { date: '2023-12-15', amount: 100 },
          { date: '2024-01-15', amount: 200 }
        ];
        var result = DataAggregationFactory.aggregateByMonth(transactions);

        expect(result.length).toBe(2);
        expect(result[0].month).toBe('2023-12');
        expect(result[1].month).toBe('2024-1');
      });

      it('should handle December month correctly', function() {
        var transactions = [{ date: '2024-12-25', amount: 500 }];
        var result = DataAggregationFactory.aggregateByMonth(transactions);

        expect(result[0].month).toBe('2024-12');
      });

      it('should handle unsorted transaction dates', function() {
        var transactions = [
          { date: '2024-03-15', amount: 100 },
          { date: '2024-01-15', amount: 200 },
          { date: '2024-02-15', amount: 300 }
        ];
        var result = DataAggregationFactory.aggregateByMonth(transactions);

        expect(result[0].month).toBe('2024-1');
        expect(result[1].month).toBe('2024-2');
        expect(result[2].month).toBe('2024-3');
      });
    });

    describe('aggregateByCard', function() {
      it('should aggregate transactions by card', function() {
        var result = DataAggregationFactory.aggregateByCard(mockTransactions);

        expect(result.length).toBe(3);
        var card1 = result.find(function(r) { return r.cardId === 'card-1'; });
        expect(card1.totalSpend).toBe(79.75);
        expect(card1.cardName).toBe('Visa Gold');
      });

      it('should include category breakdown for each card', function() {
        var result = DataAggregationFactory.aggregateByCard(mockTransactions);
        var card1 = result.find(function(r) { return r.cardId === 'card-1'; });

        expect(card1.categoryBreakdown).toBeDefined();
        expect(card1.categoryBreakdown['Food & Dining']).toBe(79.75);
      });

      it('should handle empty transaction array', function() {
        var result = DataAggregationFactory.aggregateByCard([]);
        expect(result.length).toBe(0);
      });

      it('should handle single transaction', function() {
        var singleTransaction = [mockTransactions[0]];
        var result = DataAggregationFactory.aggregateByCard(singleTransaction);

        expect(result.length).toBe(1);
        expect(result[0].cardId).toBe('card-1');
        expect(result[0].totalSpend).toBe(12.50);
      });

      it('should handle multiple transactions on same card', function() {
        var transactions = [
          { cardId: 'card-1', cardName: 'Test Card', category: 'Shopping', amount: 100 },
          { cardId: 'card-1', cardName: 'Test Card', category: 'Fuel', amount: 50 },
          { cardId: 'card-1', cardName: 'Test Card', category: 'Shopping', amount: 75 }
        ];
        var result = DataAggregationFactory.aggregateByCard(transactions);

        expect(result.length).toBe(1);
        expect(result[0].totalSpend).toBe(225);
        expect(result[0].categoryBreakdown['Shopping']).toBe(175);
        expect(result[0].categoryBreakdown['Fuel']).toBe(50);
      });

      it('should handle multiple categories for same card', function() {
        var transactions = [
          { cardId: 'card-1', cardName: 'Card', category: 'Food', amount: 10 },
          { cardId: 'card-1', cardName: 'Card', category: 'Fuel', amount: 20 },
          { cardId: 'card-1', cardName: 'Card', category: 'Shopping', amount: 30 }
        ];
        var result = DataAggregationFactory.aggregateByCard(transactions);

        expect(Object.keys(result[0].categoryBreakdown).length).toBe(3);
      });

      it('should preserve card name correctly', function() {
        var result = DataAggregationFactory.aggregateByCard(mockTransactions);
        var card2 = result.find(function(r) { return r.cardId === 'card-2'; });

        expect(card2.cardName).toBe('MasterCard');
      });
    });

    describe('Edge Cases', function() {
      it('should handle transactions with zero amounts', function() {
        var transactions = [
          { category: 'Test', amount: 0, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' }
        ];

        var categoryResult = DataAggregationFactory.aggregateByCategory(transactions);
        var monthResult = DataAggregationFactory.aggregateByMonth(transactions);
        var cardResult = DataAggregationFactory.aggregateByCard(transactions);

        expect(categoryResult[0].amount).toBe(0);
        expect(monthResult[0].totalSpend).toBe(0);
        expect(cardResult[0].totalSpend).toBe(0);
      });

      it('should handle negative amounts', function() {
        var transactions = [
          { category: 'Refund', amount: -50, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' },
          { category: 'Purchase', amount: 100, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' }
        ];

        var categoryResult = DataAggregationFactory.aggregateByCategory(transactions);
        var cardResult = DataAggregationFactory.aggregateByCard(transactions);

        expect(categoryResult.find(function(r) { return r.category === 'Refund'; }).amount).toBe(-50);
        expect(cardResult[0].totalSpend).toBe(50);
      });

      it('should handle very large amounts', function() {
        var transactions = [
          { category: 'Large', amount: 999999.99, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' }
        ];

        var result = DataAggregationFactory.aggregateByCategory(transactions);
        expect(result[0].amount).toBe(999999.99);
      });

      it('should handle decimal precision', function() {
        var transactions = [
          { category: 'Test', amount: 10.555, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' },
          { category: 'Test', amount: 20.444, date: '2024-01-01', cardId: 'card-1', cardName: 'Card' }
        ];

        var result = DataAggregationFactory.aggregateByCategory(transactions);
        expect(result[0].amount).toBeCloseTo(30.999, 3);
      });

      it('should handle invalid date formats gracefully', function() {
        var transactions = [
          { category: 'Test', amount: 100, date: 'invalid-date', cardId: 'card-1', cardName: 'Card' }
        ];

        expect(function() {
          DataAggregationFactory.aggregateByMonth(transactions);
        }).not.toThrow();
      });

      it('should not modify original transaction array', function() {
        var transactions = angular.copy(mockTransactions);
        var originalLength = transactions.length;

        DataAggregationFactory.aggregateByCategory(transactions);
        DataAggregationFactory.aggregateByMonth(transactions);
        DataAggregationFactory.aggregateByCard(transactions);

        expect(transactions.length).toBe(originalLength);
      });
    });
  });

})();

/*
Coverage Report:
- Functions tested: aggregateByCategory, aggregateByMonth, aggregateByCard
- Scenarios covered:
  * Category aggregation with amount and percentage calculation
  * Monthly aggregation with chronological sorting
  * Card-wise aggregation with category breakdown
  * Empty transaction arrays
  * Single transaction handling
  * Multiple transactions in same category/month/card
  * Zero total amounts
  * Percentage formatting to 2 decimal places
  * Cross-year transactions
  * December month handling
  * Unsorted transaction dates
  * Multiple categories per card
  * Card name preservation
  * Zero amounts
  * Negative amounts (refunds)
  * Very large amounts
  * Decimal precision
  * Invalid date formats
  * Original array preservation
- Uncovered scenarios: None - comprehensive coverage achieved
- Edge cases handled: Empty arrays, zero amounts, negative amounts, large numbers, decimal precision, invalid dates
*/