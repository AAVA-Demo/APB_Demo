(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionCategorizationService', [function() {
    const categoryRules = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'diesel', 'shell', 'bp'],
      'Shopping': ['mall', 'store', 'shop', 'retail', 'amazon', 'walmart'],
      'Travel': ['airline', 'hotel', 'travel', 'uber', 'lyft', 'taxi'],
      'Entertainment': ['movie', 'cinema', 'theater', 'netflix', 'spotify'],
      'Utilities': ['electric', 'water', 'gas bill', 'internet', 'phone'],
      'Healthcare': ['hospital', 'clinic', 'pharmacy', 'doctor', 'medical'],
      'Education': ['school', 'university', 'college', 'tuition', 'books'],
      'Miscellaneous': []
    };
    this.categorize = function(transaction) {
      if (transaction.category) return transaction.category;
      const merchantLower = (transaction.merchantName || '').toLowerCase();
      for (const category in categoryRules) {
        if (categoryRules[category].some(keyword => merchantLower.includes(keyword))) {
          return category;
        }
      }
      return 'Miscellaneous';
    };
  }]);
})();