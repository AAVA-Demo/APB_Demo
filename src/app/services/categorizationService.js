(function() {
  'use strict';
  angular.module('creditCardApp').factory('categorizationService', [function() {
    const categoryRules = {
      'Food & Dining': ['starbucks', 'restaurant', 'cafe', 'olive garden', 'mcdonald', 'pizza'],
      'Fuel': ['shell', 'chevron', 'exxon', 'gas', 'petrol'],
      'Shopping': ['amazon', 'walmart', 'target', 'best buy', 'mall'],
      'Travel': ['delta', 'united', 'hotel', 'airbnb', 'uber', 'lyft'],
      'Entertainment': ['netflix', 'spotify', 'cinema', 'theater', 'hulu'],
      'Utilities': ['electric', 'water', 'gas company', 'internet', 'phone'],
      'Healthcare': ['cvs', 'pharmacy', 'hospital', 'doctor', 'clinic'],
      'Education': ['coursera', 'udemy', 'school', 'university', 'tuition'],
      'Miscellaneous': []
    };
    return {
      categorizeTransactions: function(transactions) {
        return transactions.map(function(txn) {
          if (txn.category) return txn;
          const merchantLower = (txn.merchantName || '').toLowerCase();
          for (const category in categoryRules) {
            if (categoryRules[category].some(function(keyword) { return merchantLower.includes(keyword); })) {
              txn.category = category;
              return txn;
            }
          }
          txn.category = 'Miscellaneous';
          return txn;
        });
      }
    };
  }]);
})();