(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('TransactionCategorizationService', [function() {
      const categoryKeywords = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'pizza', 'dining'],
        'Fuel': ['gas', 'petrol', 'fuel'],
        'Shopping': ['mall', 'shop', 'store', 'retail'],
        'Travel': ['airline', 'hotel', 'taxi', 'travel'],
        'Entertainment': ['movie', 'theater', 'concert', 'gaming', 'entertainment'],
        'Utilities': ['electric', 'water', 'internet', 'utility', 'bill'],
        'Healthcare': ['hospital', 'pharmacy', 'clinic', 'health'],
        'Education': ['university', 'course', 'book', 'education'],
        'Miscellaneous': ['other', 'service']
      };
      this.categorize = function(transactions) {
        return transactions.map(function(t) {
          if (!t.category || t.category === '') {
            t.category = detectCategory(t.merchant);
          }
          return t;
        });
      };
      function detectCategory(merchant) {
        const lowerMerchant = merchant.toLowerCase();
        for (const category in categoryKeywords) {
          const keywords = categoryKeywords[category];
          for (let i = 0; i < keywords.length; i++) {
            if (lowerMerchant.indexOf(keywords[i]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      }
    }]);
})();