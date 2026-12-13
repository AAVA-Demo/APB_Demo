(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      var categoryPatterns = {
        'Food & Dining': /restaurant|cafe|food|dining|pizza|burger|starbucks/i,
        'Fuel': /fuel|gas|petrol|shell|bp|exxon/i,
        'Shopping': /amazon|walmart|target|mall|store|shop/i,
        'Travel': /airline|hotel|uber|lyft|travel|flight|booking/i,
        'Entertainment': /movie|cinema|netflix|spotify|game|concert/i,
        'Utilities': /electric|water|internet|phone|utility|bill/i,
        'Healthcare': /hospital|pharmacy|doctor|medical|health/i,
        'Education': /school|university|college|tuition|book/i
      };
      this.categorizeTransactions = function(transactions) {
        return transactions.map(function(t) {
          if (t.category) return t;
          var matched = 'Miscellaneous';
          for (var cat in categoryPatterns) {
            if (categoryPatterns[cat].test(t.merchantName) || categoryPatterns[cat].test(t.description || '')) {
              matched = cat;
              break;
            }
          }
          t.category = matched;
          return t;
        });
      };
    }]);
})();