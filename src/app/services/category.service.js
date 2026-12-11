(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryService', [function() {
      var self = this;
      var categories = [
        'Food & Dining',
        'Fuel',
        'Shopping',
        'Travel',
        'Entertainment',
        'Utilities',
        'Healthcare',
        'Education',
        'Miscellaneous'
      ];
      var categoryKeywords = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger', 'starbucks'],
        'Fuel': ['gas', 'fuel', 'petrol', 'diesel', 'shell', 'bp'],
        'Shopping': ['amazon', 'walmart', 'target', 'mall', 'store', 'shop'],
        'Travel': ['airline', 'hotel', 'uber', 'lyft', 'taxi', 'flight', 'booking'],
        'Entertainment': ['movie', 'cinema', 'netflix', 'spotify', 'game', 'concert'],
        'Utilities': ['electric', 'water', 'internet', 'phone', 'utility', 'bill'],
        'Healthcare': ['hospital', 'pharmacy', 'doctor', 'medical', 'health', 'clinic'],
        'Education': ['school', 'university', 'course', 'tuition', 'book', 'education']
      };
      self.categorize = function(transactions) {
        return transactions.map(function(txn) {
          if (!txn.category) {
            txn.category = self.classifyTransaction(txn.description);
          }
          return txn;
        });
      };
      self.classifyTransaction = function(description) {
        if (!description) return 'Miscellaneous';
        var lowerDesc = description.toLowerCase();
        for (var cat in categoryKeywords) {
          var keywords = categoryKeywords[cat];
          for (var i = 0; i < keywords.length; i++) {
            if (lowerDesc.indexOf(keywords[i]) !== -1) {
              return cat;
            }
          }
        }
        return 'Miscellaneous';
      };
      self.getCategories = function() {
        return categories;
      };
    }]);
})();