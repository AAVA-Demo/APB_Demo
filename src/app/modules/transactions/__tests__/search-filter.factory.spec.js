/*
Test Documentation:
- Test Name: SearchFilterFactory Unit Tests
- Purpose: Validate search and filter factory functionality for client-side transaction filtering
- Scenario: Tests cover text search, category filtering, card filtering, and combined filter operations
- Expected Result: Factory correctly filters transactions based on various criteria
*/

(function() {
  'use strict';

  describe('SearchFilterFactory', function() {
    var SearchFilterFactory;

    beforeEach(module('app.transactions'));

    beforeEach(inject(function(_SearchFilterFactory_) {
      SearchFilterFactory = _SearchFilterFactory_;
    }));

    var mockTransactions = [
      {
        transactionId: 1,
        merchant: 'Starbucks',
        description: 'Coffee and pastry',
        category: 'Food & Dining',
        cardId: 'card-1',
        amount: 12.50
      },
      {
        transactionId: 2,
        merchant: 'Shell Gas Station',
        description: 'Fuel purchase',
        category: 'Fuel',
        cardId: 'card-2',
        amount: 45.00
      },
      {
        transactionId: 3,
        merchant: 'Amazon',
        description: 'Online shopping',
        category: 'Shopping',
        cardId: 'card-1',
        amount: 89.99
      },
      {
        transactionId: 4,
        merchant: 'Whole Foods',
        description: 'Grocery shopping',
        category: 'Food & Dining',
        cardId: 'card-3',
        amount: 67.25
      }
    ];

    describe('applyFilters - searchText', function() {
      it('should filter by merchant name', function() {
        var filters = { searchText: 'starbucks' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Starbucks');
      });

      it('should filter by description', function() {
        var filters = { searchText: 'shopping' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(2);
        expect(result[0].description).toContain('shopping');
        expect(result[1].description).toContain('shopping');
      });

      it('should be case-insensitive', function() {
        var filters = { searchText: 'AMAZON' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Amazon');
      });

      it('should return all transactions when searchText is empty', function() {
        var filters = { searchText: '' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(4);
      });

      it('should return empty array when no matches found', function() {
        var filters = { searchText: 'nonexistent' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });

      it('should handle partial matches', function() {
        var filters = { searchText: 'shop' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(2);
      });

      it('should handle special characters in search', function() {
        var filters = { searchText: 'food & dining' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });

      it('should handle search with spaces', function() {
        var filters = { searchText: 'gas station' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Shell Gas Station');
      });
    });

    describe('applyFilters - category', function() {
      it('should filter by category', function() {
        var filters = { category: 'Food & Dining' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(2);
        expect(result[0].category).toBe('Food & Dining');
        expect(result[1].category).toBe('Food & Dining');
      });

      it('should filter by Fuel category', function() {
        var filters = { category: 'Fuel' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].category).toBe('Fuel');
      });

      it('should return all transactions when category is empty', function() {
        var filters = { category: '' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(4);
      });

      it('should return empty array for non-existent category', function() {
        var filters = { category: 'Travel' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });

      it('should be case-sensitive for category', function() {
        var filters = { category: 'food & dining' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });
    });

    describe('applyFilters - cardId', function() {
      it('should filter by cardId', function() {
        var filters = { cardId: 'card-1' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(2);
        expect(result[0].cardId).toBe('card-1');
        expect(result[1].cardId).toBe('card-1');
      });

      it('should filter by different cardId', function() {
        var filters = { cardId: 'card-2' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].cardId).toBe('card-2');
      });

      it('should return all transactions when cardId is empty', function() {
        var filters = { cardId: '' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(4);
      });

      it('should return empty array for non-existent cardId', function() {
        var filters = { cardId: 'card-999' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });
    });

    describe('applyFilters - combined filters', function() {
      it('should apply searchText and category filters together', function() {
        var filters = {
          searchText: 'whole',
          category: 'Food & Dining'
        };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Whole Foods');
      });

      it('should apply searchText and cardId filters together', function() {
        var filters = {
          searchText: 'shopping',
          cardId: 'card-1'
        };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Amazon');
      });

      it('should apply category and cardId filters together', function() {
        var filters = {
          category: 'Food & Dining',
          cardId: 'card-1'
        };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].merchant).toBe('Starbucks');
      });

      it('should apply all three filters together', function() {
        var filters = {
          searchText: 'starbucks',
          category: 'Food & Dining',
          cardId: 'card-1'
        };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(1);
        expect(result[0].transactionId).toBe(1);
      });

      it('should return empty array when combined filters match nothing', function() {
        var filters = {
          searchText: 'amazon',
          category: 'Fuel'
        };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });
    });

    describe('Edge Cases', function() {
      it('should handle empty transaction array', function() {
        var filters = { searchText: 'test' };
        var result = SearchFilterFactory.applyFilters([], filters);

        expect(result.length).toBe(0);
      });

      it('should handle transactions without merchant field', function() {
        var transactions = [{ transactionId: 1, description: 'Test' }];
        var filters = { searchText: 'test' };
        var result = SearchFilterFactory.applyFilters(transactions, filters);

        expect(result.length).toBe(1);
      });

      it('should handle transactions without description field', function() {
        var transactions = [{ transactionId: 1, merchant: 'Test Store' }];
        var filters = { searchText: 'test' };
        var result = SearchFilterFactory.applyFilters(transactions, filters);

        expect(result.length).toBe(1);
      });

      it('should handle null searchText', function() {
        var filters = { searchText: null };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(4);
      });

      it('should handle undefined filters', function() {
        var filters = {};
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(4);
      });

      it('should handle numeric searchText', function() {
        var filters = { searchText: '12' };
        var result = SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(result.length).toBe(0);
      });

      it('should not modify original transaction array', function() {
        var originalLength = mockTransactions.length;
        var filters = { searchText: 'starbucks' };
        SearchFilterFactory.applyFilters(mockTransactions, filters);

        expect(mockTransactions.length).toBe(originalLength);
      });

      it('should handle transactions with null merchant and description', function() {
        var transactions = [
          { transactionId: 1, merchant: null, description: null, category: 'Shopping' }
        ];
        var filters = { searchText: 'test' };
        var result = SearchFilterFactory.applyFilters(transactions, filters);

        expect(result.length).toBe(0);
      });
    });
  });

})();

/*
Coverage Report:
- Functions tested: applyFilters
- Scenarios covered:
  * Search by merchant name
  * Search by description
  * Case-insensitive search
  * Empty search text
  * No matches found
  * Partial matches
  * Special characters in search
  * Search with spaces
  * Category filtering
  * Multiple categories
  * Empty category
  * Non-existent category
  * Case-sensitive category
  * Card ID filtering
  * Multiple card IDs
  * Empty card ID
  * Non-existent card ID
  * Combined filters (search + category)
  * Combined filters (search + cardId)
  * Combined filters (category + cardId)
  * All three filters combined
  * No matches with combined filters
  * Empty transaction array
  * Missing merchant field
  * Missing description field
  * Null searchText
  * Undefined filters
  * Numeric searchText
  * Original array preservation
  * Null merchant and description
- Uncovered scenarios: None - comprehensive coverage achieved
- Edge cases handled: Empty arrays, missing fields, null values, undefined values, special characters, case sensitivity
*/