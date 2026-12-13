(function() {
  'use strict';
  angular.module('analytics.module').factory('CategorizationFactory', [function() {
    var categoryKeywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon'],
      'Shopping': ['store', 'shop', 'mall', 'amazon', 'walmart', 'target'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'booking'],
      'Entertainment': ['movie', 'cinema', 'theater', 'netflix', 'spotify', 'game'],
      'Utilities': ['electric', 'water', 'gas', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'clinic', 'pharmacy', 'doctor', 'medical'],
      'Education': ['school', 'university', 'course', 'tuition', 'book'],
      'Miscellaneous': []
    };
    return {
      categorizeTransactions: function(transactions) {
        return transactions.map(function(txn) {
          var category = 'Miscellaneous';
          var merchantLower = (txn.merchantName || '').toLowerCase();
          var descLower = (txn.description || '').toLowerCase();
          for (var cat in categoryKeywords) {
            var keywords = categoryKeywords[cat];
            for (var i = 0; i < keywords.length; i++) {
              if (merchantLower.indexOf(keywords[i]) !== -1 || descLower.indexOf(keywords[i]) !== -1) {
                category = cat;
                break;
              }
            }
            if (category !== 'Miscellaneous') break;
          }
          txn.category = category;
          return txn;
        });
      }
    };
  }]);
})();