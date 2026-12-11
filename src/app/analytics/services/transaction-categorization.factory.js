(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('TransactionCategorizationFactory', [function() {
      const categories = [
        'Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment',
        'Utilities', 'Healthcare', 'Education', 'Miscellaneous'
      ];
      const merchantCategoryMap = {
        'restaurant': 'Food & Dining',
        'grocery': 'Food & Dining',
        'gas': 'Fuel',
        'fuel': 'Fuel',
        'retail': 'Shopping',
        'store': 'Shopping',
        'airline': 'Travel',
        'hotel': 'Travel',
        'movie': 'Entertainment',
        'theater': 'Entertainment',
        'electric': 'Utilities',
        'water': 'Utilities',
        'hospital': 'Healthcare',
        'pharmacy': 'Healthcare',
        'school': 'Education',
        'university': 'Education'
      };
      function categorizeTransaction(transaction) {
        if (transaction.category && categories.includes(transaction.category)) {
          return transaction.category;
        }
        const merchantLower = (transaction.merchantName || '').toLowerCase();
        for (const key in merchantCategoryMap) {
          if (merchantLower.includes(key)) {
            return merchantCategoryMap[key];
          }
        }
        return 'Miscellaneous';
      }
      return {
        categorizeTransactions: function(transactions) {
          return transactions.map(function(txn) {
            return Object.assign({}, txn, {
              category: categorizeTransaction(txn)
            });
          });
        },
        getCategories: function() {
          return categories;
        }
      };
    }]);
})();