(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      var self = this;
      var categoryMap = {
        'Restaurant': 'Food & Dining',
        'Cafe': 'Food & Dining',
        'Gas Station': 'Fuel',
        'Mall': 'Shopping',
        'Store': 'Shopping',
        'Airline': 'Travel',
        'Hotel': 'Travel',
        'Cinema': 'Entertainment',
        'Concert': 'Entertainment',
        'Electric': 'Utilities',
        'Water': 'Utilities',
        'Pharmacy': 'Healthcare',
        'Hospital': 'Healthcare',
        'Course': 'Education',
        'School': 'Education'
      };
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || txn.category === 'Uncategorized') {
            for (var key in categoryMap) {
              if (txn.merchant && txn.merchant.indexOf(key) !== -1) {
                txn.category = categoryMap[key];
                break;
              }
            }
            if (!txn.category) {
              txn.category = 'Miscellaneous';
            }
          }
          return txn;
        });
      };
      self.getCategories = function() {
        return ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      };
    }]);
})();