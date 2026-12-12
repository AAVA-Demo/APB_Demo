(function() {
  'use strict';
  angular.module('app.analytics')
    .factory('CategoryFactory', function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      var categoryKeywords = {
        'Food & Dining': ['starbucks', 'restaurant', 'cafe', 'dining', 'grocery', 'food'],
        'Fuel': ['gas', 'fuel', 'shell', 'exxon', 'chevron'],
        'Shopping': ['amazon', 'walmart', 'target', 'best buy', 'mall', 'store'],
        'Travel': ['airline', 'hotel', 'flight', 'booking', 'travel', 'delta', 'united'],
        'Entertainment': ['theater', 'movie', 'concert', 'amc', 'netflix', 'spotify'],
        'Utilities': ['electric', 'water', 'gas bill', 'utility', 'internet', 'phone'],
        'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'clinic', 'health'],
        'Education': ['university', 'school', 'bookstore', 'course', 'tuition', 'education'],
        'Miscellaneous': ['misc', 'other', 'general']
      };
      return {
        categorizeTransaction: function(transaction) {
          if (transaction.category) return transaction.category;
          var merchantLower = (transaction.merchantName || '').toLowerCase();
          for (var cat in categoryKeywords) {
            var keywords = categoryKeywords[cat];
            for (var i = 0; i < keywords.length; i++) {
              if (merchantLower.indexOf(keywords[i]) > -1) {
                return cat;
              }
            }
          }
          return 'Miscellaneous';
        },
        getCategories: function() {
          return categories;
        }
      };
    });
})();