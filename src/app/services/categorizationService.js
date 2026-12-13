(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      const categoryRules = new Map([
        ['Food & Dining', ['restaurant', 'cafe', 'grocery', 'food']],
        ['Fuel', ['gas', 'fuel', 'petrol']],
        ['Shopping', ['store', 'mall', 'electronics', 'shop']],
        ['Travel', ['airline', 'hotel', 'travel', 'flight']],
        ['Entertainment', ['cinema', 'movie', 'theatre', 'entertainment']],
        ['Utilities', ['electric', 'water', 'utility', 'bill']],
        ['Healthcare', ['pharmacy', 'hospital', 'clinic', 'health']],
        ['Education', ['course', 'school', 'university', 'education']],
        ['Miscellaneous', ['gift', 'other', 'misc']]
      ]);
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (txn.category) return txn;
          const merchant = (txn.merchant || '').toLowerCase();
          for (let [category, keywords] of categoryRules) {
            if (keywords.some(kw => merchant.includes(kw))) {
              txn.category = category;
              return txn;
            }
          }
          txn.category = 'Miscellaneous';
          return txn;
        });
      };
    }]);
})();