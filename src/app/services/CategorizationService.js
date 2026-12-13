(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategorizationService', [function() {
      var rules = {
        'Food & Dining': ['restaurant', 'cafe', 'food', 'dining', 'pizza', 'burger'],
        'Fuel': ['gas', 'fuel', 'petrol', 'station'],
        'Shopping': ['mall', 'store', 'shop', 'retail', 'clothes', 'electronics'],
        'Travel': ['airline', 'hotel', 'flight', 'travel', 'booking'],
        'Entertainment': ['movie', 'theater', 'cinema', 'entertainment', 'concert'],
        'Utilities': ['electric', 'water', 'utility', 'bill', 'internet'],
        'Healthcare': ['hospital', 'clinic', 'doctor', 'medical', 'pharmacy'],
        'Education': ['university', 'school', 'course', 'education', 'tuition'],
        'Miscellaneous': ['misc', 'general', 'other']
      };
      this.categorize = function(transaction) {
        var merchant = (transaction.merchant || '').toLowerCase();
        var description = (transaction.description || '').toLowerCase();
        for (var category in rules) {
          for (var i = 0; i < rules[category].length; i++) {
            if (merchant.indexOf(rules[category][i]) !== -1 || description.indexOf(rules[category][i]) !== -1) {
              return category;
            }
          }
        }
        return 'Miscellaneous';
      };
    }]);
})();