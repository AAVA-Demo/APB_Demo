(function() {
  'use strict';
  angular.module('analyticsModule')
    .service('TransactionCategorizationService', [TransactionCategorizationService]);
  function TransactionCategorizationService() {
    var service = {
      categorizeTransactions: categorizeTransactions
    };
    var categoryKeywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon'],
      'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'travel'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'concert'],
      'Utilities': ['electric', 'water', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'clinic', 'medical'],
      'Education': ['school', 'university', 'course', 'tuition', 'books']
    };
    return service;
    function categorizeTransactions(transactions) {
      return transactions.map(function(txn) {
        var category = 'Miscellaneous';
        var merchant = (txn.merchantName || '').toLowerCase();
        for (var cat in categoryKeywords) {
          if (categoryKeywords[cat].some(function(keyword) { return merchant.indexOf(keyword) !== -1; })) {
            category = cat;
            break;
          }
        }
        return angular.extend({}, txn, { category: category });
      });
    }
  }
})();