(function() {
  'use strict';
  angular.module('analyticsModule')
    .factory('CategoryClassifierFactory', [function() {
      var categoryKeywords = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
        'Fuel': ['gas', 'fuel', 'petrol', 'station'],
        'Shopping': ['store', 'shop', 'mall', 'retail', 'amazon', 'online'],
        'Travel': ['flight', 'hotel', 'airline', 'travel', 'booking', 'uber', 'taxi'],
        'Entertainment': ['movie', 'concert', 'theater', 'entertainment', 'netflix', 'spotify'],
        'Utilities': ['electric', 'water', 'gas', 'internet', 'phone', 'utility'],
        'Healthcare': ['hospital', 'clinic', 'pharmacy', 'doctor', 'medical', 'health'],
        'Education': ['university', 'school', 'college', 'education', 'tuition', 'books']
      };
      return {
        classifyCategory: function(transaction) {
          if (transaction.category) {
            return transaction.category;
          }
          var description = (transaction.description || '').toLowerCase();
          var merchantName = (transaction.merchantName || '').toLowerCase();
          var text = description + ' ' + merchantName;
          for (var category in categoryKeywords) {
            var keywords = categoryKeywords[category];
            for (var i = 0; i < keywords.length; i++) {
              if (text.indexOf(keywords[i]) !== -1) {
                return category;
              }
            }
          }
          return 'Miscellaneous';
        }
      };
    }]);
})();