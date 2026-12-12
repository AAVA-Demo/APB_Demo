(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('CategoryClassificationService', [function() {
      var self = this;
      var merchantCategoryMap = new Map([
        ['Restaurant', 'Food & Dining'],
        ['Gas Station', 'Fuel'],
        ['Store', 'Shopping'],
        ['Cinema', 'Entertainment'],
        ['Airline', 'Travel'],
        ['Utility', 'Utilities'],
        ['Hospital', 'Healthcare'],
        ['School', 'Education']
      ]);
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(t) {
          if (!t.category || t.category === 'Miscellaneous') {
            for (var key of merchantCategoryMap.keys()) {
              if (t.merchant && t.merchant.includes(key)) {
                t.category = merchantCategoryMap.get(key);
                break;
              }
            }
          }
          if (!t.category) t.category = 'Miscellaneous';
          return t;
        });
      };
    }]);
})();