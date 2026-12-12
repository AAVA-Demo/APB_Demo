(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', CategorizationService);
  CategorizationService.$inject = ['CATEGORIES'];
  function CategorizationService(CATEGORIES) {
    var service = {
      categorizeTransactions: categorizeTransactions
    };
    var categoryKeywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon'],
      'Shopping': ['store', 'shop', 'mall', 'retail', 'amazon', 'walmart'],
      'Travel': ['airline', 'hotel', 'travel', 'uber', 'lyft', 'taxi'],
      'Entertainment': ['movie', 'cinema', 'theater', 'concert', 'netflix', 'spotify'],
      'Utilities': ['electric', 'water', 'gas', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'doctor', 'pharmacy', 'medical', 'health'],
      'Education': ['school', 'college', 'university', 'course', 'tuition'],
      'Miscellaneous': []
    };
    return service;
    function categorizeTransactions(transactions) {
      return transactions.map(function(transaction) {
        var category = 'Miscellaneous';
        var merchantName = (transaction.merchantName || '').toLowerCase();
        var merchantCategory = (transaction.merchantCategory || '').toLowerCase();
        for (var cat in categoryKeywords) {
          var keywords = categoryKeywords[cat];
          for (var i = 0; i < keywords.length; i++) {
            if (merchantName.indexOf(keywords[i]) > -1 || merchantCategory.indexOf(keywords[i]) > -1) {
              category = cat;
              break;
            }
          }
          if (category !== 'Miscellaneous') break;
        }
        transaction.category = category;
        return transaction;
      });
    }
  }
})();