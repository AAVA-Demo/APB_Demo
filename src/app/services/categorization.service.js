(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [CategorizationService]);
  function CategorizationService() {
    var service = {
      categorizeTransactions: categorizeTransactions
    };
    var categoryRules = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon'],
      'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight'],
      'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'concert'],
      'Utilities': ['electric', 'water', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health'],
      'Education': ['school', 'university', 'course', 'tuition', 'books']
    };
    return service;
    function categorizeTransactions(transactions) {
      return transactions.map(function(txn) {
        if (!txn.category) {
          txn.category = detectCategory(txn.merchant || txn.description || '');
        }
        return txn;
      });
    }
    function detectCategory(text) {
      var lowerText = (text || '').toLowerCase();
      for (var category in categoryRules) {
        var keywords = categoryRules[category];
        for (var i = 0; i < keywords.length; i++) {
          if (lowerText.indexOf(keywords[i]) !== -1) {
            return category;
          }
        }
      }
      return 'Miscellaneous';
    }
  }
})();