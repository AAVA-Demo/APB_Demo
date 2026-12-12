(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategorizationService', [function() {
      var self = this;
      var categoryRules = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dinner', 'lunch', 'breakfast'],
        'Fuel': ['gas', 'fuel', 'petrol'],
        'Shopping': ['mall', 'store', 'shop', 'clothing', 'electronics'],
        'Travel': ['airline', 'hotel', 'flight', 'travel'],
        'Entertainment': ['cinema', 'movie', 'theater', 'entertainment'],
        'Utilities': ['electric', 'water', 'gas', 'utility', 'internet'],
        'Healthcare': ['hospital', 'clinic', 'doctor', 'pharmacy', 'medical'],
        'Education': ['university', 'school', 'course', 'education'],
        'Miscellaneous': ['misc', 'other']
      };
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category || txn.category === '') {
            txn.category = self.detectCategory(txn.merchant, txn.description);
          }
          return txn;
        });
      };
      self.detectCategory = function(merchant, description) {
        var text = (merchant + ' ' + description).toLowerCase();
        for (var category in categoryRules) {
          var keywords = categoryRules[category];
          for (var i = 0; i < keywords.length; i++) {
            if (text.indexOf(keywords[i]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      };
    }]);
})();