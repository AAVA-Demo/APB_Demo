(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('categoryClassificationService', [function() {
      var categoryMap = {
        'Food & Dining': ['restaurant', 'food', 'dining', 'cafe', 'bakery'],
        'Fuel': ['fuel', 'gas', 'petrol', 'diesel'],
        'Shopping': ['shopping', 'retail', 'store', 'mall'],
        'Travel': ['travel', 'hotel', 'flight', 'airline', 'booking'],
        'Entertainment': ['entertainment', 'movie', 'cinema', 'theatre', 'game'],
        'Utilities': ['utility', 'electric', 'water', 'internet', 'phone'],
        'Healthcare': ['healthcare', 'medical', 'hospital', 'pharmacy', 'doctor'],
        'Education': ['education', 'school', 'college', 'university', 'course'],
        'Miscellaneous': []
      };
      this.classifyTransactions = function(transactions) {
        return transactions.map(function(txn) {
          var category = 'Miscellaneous';
          var merchantLower = (txn.merchantName || '').toLowerCase();
          var descLower = (txn.description || '').toLowerCase();
          for (var cat in categoryMap) {
            if (categoryMap[cat].some(function(keyword) {
              return merchantLower.includes(keyword) || descLower.includes(keyword);
            })) {
              category = cat;
              break;
            }
          }
          return angular.extend({}, txn, { category: category });
        });
      };
    }]);
})();