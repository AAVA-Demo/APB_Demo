(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .factory('CategoryMapperFactory', [function() {
      var categoryPatterns = {
        'Food & Dining': /starbucks|restaurant|cafe|dining|food|mcdonald|burger|pizza/i,
        'Fuel': /shell|gas|fuel|bp|exxon|chevron|petrol/i,
        'Shopping': /amazon|walmart|target|shopping|store|mall|best buy/i,
        'Travel': /airline|hotel|travel|flight|delta|united|hilton|marriott/i,
        'Entertainment': /netflix|spotify|hulu|movie|theater|entertainment|gaming/i,
        'Utilities': /electric|water|gas|utility|internet|phone|bill/i,
        'Healthcare': /pharmacy|hospital|doctor|medical|health|cvs|walgreens/i,
        'Education': /university|school|education|bookstore|tuition|course/i
      };
      return {
        categorizeTransactions: function(transactions) {
          return transactions.map(function(txn) {
            if (!txn.category || txn.category === '') {
              txn.category = categorizeByMerchant(txn.merchant);
            }
            return txn;
          });
        }
      };
      function categorizeByMerchant(merchant) {
        for (var category in categoryPatterns) {
          if (categoryPatterns[category].test(merchant)) {
            return category;
          }
        }
        return 'Miscellaneous';
      }
    }]);
})();