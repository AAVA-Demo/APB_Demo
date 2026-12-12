(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategorizationService', [function() {
      var categoryRules = {
        'Food & Dining': ['restaurant', 'cafe', 'pizza', 'food', 'dining'],
        'Fuel': ['gas', 'fuel', 'petrol'],
        'Shopping': ['mall', 'shop', 'store', 'supermarket', 'retail'],
        'Travel': ['airline', 'hotel', 'rental', 'travel', 'flight'],
        'Entertainment': ['cinema', 'movie', 'concert', 'streaming', 'entertainment'],
        'Utilities': ['electric', 'water', 'internet', 'utility', 'phone'],
        'Healthcare': ['pharmacy', 'clinic', 'hospital', 'medical', 'health'],
        'Education': ['book', 'course', 'university', 'school', 'education'],
        'Miscellaneous': []
      };
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) {
            txn.category = detectCategory(txn.merchantName);
          }
          return txn;
        });
      };
      function detectCategory(merchantName) {
        var merchant = merchantName.toLowerCase();
        for (var category in categoryRules) {
          var keywords = categoryRules[category];
          for (var i = 0; i < keywords.length; i++) {
            if (merchant.indexOf(keywords[i]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      }
    }]);
})();