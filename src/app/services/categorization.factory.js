(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CategorizationFactory', [function() {
      var categories = {
        'Food & Dining': ['starbucks', 'restaurant', 'cafe', 'food', 'dining', 'mcdonald', 'pizza', 'walmart'],
        'Fuel': ['shell', 'exxon', 'chevron', 'gas', 'fuel', 'petrol'],
        'Shopping': ['amazon', 'target', 'bestbuy', 'mall', 'store', 'shop'],
        'Travel': ['airline', 'hotel', 'uber', 'lyft', 'delta', 'united', 'marriott', 'flight'],
        'Entertainment': ['netflix', 'spotify', 'movie', 'theater', 'concert', 'hulu'],
        'Utilities': ['verizon', 'att', 'electric', 'water', 'internet', 'phone', 'utility'],
        'Healthcare': ['pharmacy', 'cvs', 'walgreens', 'hospital', 'doctor', 'medical'],
        'Education': ['coursera', 'udemy', 'school', 'university', 'tuition', 'books'],
        'Miscellaneous': []
      };
      
      return {
        categorize: function(transaction) {
          var merchant = (transaction.merchant || '').toLowerCase();
          var description = (transaction.description || '').toLowerCase();
          var text = merchant + ' ' + description;
          
          for (var category in categories) {
            var keywords = categories[category];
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