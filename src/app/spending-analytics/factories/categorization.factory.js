(function() {
  'use strict';
  angular.module('creditCardApp.spendingAnalytics')
    .factory('CategorizationFactory', [function() {
      const categories = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger', 'starbucks', 'mcdonald'],
        'Fuel': ['fuel', 'gas', 'petrol', 'shell', 'bp', 'exxon'],
        'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop', 'retail'],
        'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight', 'booking', 'airbnb'],
        'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game', 'concert', 'theater'],
        'Utilities': ['electric', 'water', 'gas', 'internet', 'phone', 'utility', 'bill'],
        'Healthcare': ['hospital', 'clinic', 'pharmacy', 'doctor', 'medical', 'health'],
        'Education': ['school', 'university', 'college', 'course', 'tuition', 'book'],
        'Miscellaneous': []
      };
      return {
        categorize: function(transaction) {
          const merchantLower = (transaction.merchantName || '').toLowerCase();
          const descLower = (transaction.description || '').toLowerCase();
          for (const category in categories) {
            const keywords = categories[category];
            for (let i = 0; i < keywords.length; i++) {
              if (merchantLower.includes(keywords[i]) || descLower.includes(keywords[i])) {
                return category;
              }
            }
          }
          return 'Miscellaneous';
        }
      };
    }]);
})();