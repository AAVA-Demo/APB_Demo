(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', ['TransactionAPI', '$q', function(TransactionAPI, $q) {
    var categoryRules = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'starbucks', 'mcdonald'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon', 'bp'],
      'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game', 'concert'],
      'Utilities': ['electric', 'water', 'gas bill', 'internet', 'phone'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical'],
      'Education': ['school', 'university', 'course', 'book', 'tuition'],
      'Miscellaneous': []
    };
    this.categorizeTransactions = function(transactions) {
      return transactions.map(function(transaction) {
        var category = 'Miscellaneous';
        var desc = (transaction.description || '').toLowerCase();
        var merchant = (transaction.merchantName || '').toLowerCase();
        for (var cat in categoryRules) {
          if (categoryRules[cat].some(function(keyword) {
            return desc.includes(keyword) || merchant.includes(keyword);
          })) {
            category = cat;
            break;
          }
        }
        return angular.extend({}, transaction, { category: category });
      });
    };
  }]);
})();