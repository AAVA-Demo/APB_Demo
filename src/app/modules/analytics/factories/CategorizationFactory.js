(function() {
  'use strict';
  angular.module('analyticsModule').factory('CategorizationFactory', [function() {
    var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    var keywords = {
      'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
      'Fuel': ['gas', 'fuel', 'petrol', 'shell', 'exxon'],
      'Shopping': ['store', 'shop', 'mall', 'amazon', 'walmart', 'target'],
      'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight'],
      'Entertainment': ['movie', 'theater', 'netflix', 'spotify', 'concert'],
      'Utilities': ['electric', 'water', 'internet', 'phone', 'utility'],
      'Healthcare': ['hospital', 'doctor', 'pharmacy', 'medical', 'clinic'],
      'Education': ['school', 'university', 'course', 'tuition', 'book']
    };
    function categorizeTransaction(txn) {
      var desc = (txn.description || '').toLowerCase();
      var merchant = (txn.merchantName || '').toLowerCase();
      var text = desc + ' ' + merchant;
      for (var cat in keywords) {
        for (var i = 0; i < keywords[cat].length; i++) {
          if (text.indexOf(keywords[cat][i]) !== -1) {
            return cat;
          }
        }
      }
      return 'Miscellaneous';
    }
    return {
      categorize: function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) txn.category = categorizeTransaction(txn);
          return txn;
        });
      }
    };
  }]);
})();