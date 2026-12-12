(function() {
  'use strict';
  angular.module('app.analytics').service('CategorizationService', [function() {
    var self = this;
    var categoryKeywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'swiggy', 'zomato'],
      'Fuel': ['petrol', 'diesel', 'gas', 'fuel', 'hp', 'bharat petroleum'],
      'Shopping': ['amazon', 'flipkart', 'mall', 'store', 'shop'],
      'Travel': ['airline', 'hotel', 'uber', 'ola', 'travel', 'booking'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'entertainment'],
      'Utilities': ['electricity', 'water', 'internet', 'mobile', 'utility'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health'],
      'Education': ['school', 'college', 'university', 'course', 'education']
    };
    self.categorizeTransactions = function(transactions) {
      return transactions.map(function(txn) {
        var categorized = angular.copy(txn);
        if (!categorized.category) {
          categorized.category = 'Miscellaneous';
          var merchant = (categorized.merchantName || '').toLowerCase();
          for (var cat in categoryKeywords) {
            if (categoryKeywords[cat].some(function(kw) { return merchant.indexOf(kw) > -1; })) {
              categorized.category = cat;
              break;
            }
          }
        }
        return categorized;
      });
    };
  }]);
})();