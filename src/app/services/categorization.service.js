(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      const categoryMap = {
        'Restaurant': 'Food & Dining',
        'Gas': 'Fuel',
        'Mall': 'Shopping',
        'Airline': 'Travel',
        'Cinema': 'Entertainment',
        'Electric': 'Utilities',
        'Hospital': 'Healthcare',
        'School': 'Education'
      };
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) {
            for (const key in categoryMap) {
              if (txn.merchantName.includes(key)) {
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
    }]);