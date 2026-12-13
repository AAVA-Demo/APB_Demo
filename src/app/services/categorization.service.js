(function() {
  'use strict';
  angular.module('creditCardApp').service('CategorizationService', [function() {
    var self = this;
    var categoryRules = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['fuel', 'gas', 'petrol', 'diesel', 'shell', 'bp'],
      'Shopping': ['amazon', 'walmart', 'mall', 'store', 'shop'],
      'Travel': ['airline', 'hotel', 'uber', 'taxi', 'booking'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game'],
      'Utilities': ['electric', 'water', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health'],
      'Education': ['school', 'university', 'course', 'book', 'tuition'],
      'Miscellaneous': []
    };
    self.categorizeTransactions = function(transactions) {
      return transactions.map(function(txn) {
        var merchant = (txn.merchant || '').toLowerCase();
        var category = 'Miscellaneous';
        for (var cat in categoryRules) {
          if (categoryRules[cat].some(function(keyword) { return merchant.indexOf(keyword) !== -1; })) {
            category = cat;
            break;
          }
        }
        txn.category = category;
        return txn;
      });
    };
  }]);
})();