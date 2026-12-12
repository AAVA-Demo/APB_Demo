(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', [function() {
    var self = this;
    var categoryMap = {
      'restaurant': 'Food & Dining',
      'grocery': 'Food & Dining',
      'cafe': 'Food & Dining',
      'gas': 'Fuel',
      'petrol': 'Fuel',
      'mall': 'Shopping',
      'store': 'Shopping',
      'amazon': 'Shopping',
      'flight': 'Travel',
      'hotel': 'Travel',
      'uber': 'Travel',
      'movie': 'Entertainment',
      'netflix': 'Entertainment',
      'spotify': 'Entertainment',
      'electric': 'Utilities',
      'water': 'Utilities',
      'internet': 'Utilities',
      'hospital': 'Healthcare',
      'pharmacy': 'Healthcare',
      'school': 'Education',
      'university': 'Education'
    };
    var categories = [
      'Food & Dining',
      'Fuel',
      'Shopping',
      'Travel',
      'Entertainment',
      'Utilities',
      'Healthcare',
      'Education',
      'Miscellaneous'
    ];
    self.categorizeTransactions = function(transactions) {
      return transactions.map(function(txn) {
        if (!txn.category) {
          var merchant = (txn.merchantName || '').toLowerCase();
          txn.category = 'Miscellaneous';
          for (var key in categoryMap) {
            if (merchant.indexOf(key) !== -1) {
              txn.category = categoryMap[key];
              break;
            }
          }
        }
        return txn;
      });
    };
    self.getCategories = function() {
      return categories;
    };
  }]);
})();