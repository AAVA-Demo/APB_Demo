(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .service('CategorizationService', ['SPENDING_CATEGORIES', function(SPENDING_CATEGORIES) {
      var self = this;
      var categoryKeywords = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger', 'starbucks'],
        'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon', 'bp'],
        'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
        'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight', 'booking'],
        'Entertainment': ['movie', 'theater', 'netflix', 'spotify', 'game', 'concert'],
        'Utilities': ['electric', 'water', 'internet', 'phone', 'utility', 'bill'],
        'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'clinic', 'health'],
        'Education': ['school', 'university', 'course', 'book', 'tuition', 'education'],
        'Miscellaneous': []
      };
      self.categorizeTransactions = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) {
            txn.category = self.detectCategory(txn.merchantName || txn.description || '');
          }
          return txn;
        });
      };
      self.detectCategory = function(text) {
        var lowerText = (text || '').toLowerCase();
        for (var i = 0; i < SPENDING_CATEGORIES.length - 1; i++) {
          var category = SPENDING_CATEGORIES[i];
          var keywords = categoryKeywords[category] || [];
          for (var j = 0; j < keywords.length; j++) {
            if (lowerText.indexOf(keywords[j]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      };
    }]);
})();