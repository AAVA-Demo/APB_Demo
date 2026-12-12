(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CategoryClassificationService', [function() {
      var SPENDING_CATEGORIES = [
        'Food & Dining', 'Fuel', 'Shopping', 'Travel',
        'Entertainment', 'Utilities', 'Healthcare',
        'Education', 'Miscellaneous'
      ];
      this.getCategories = function() {
        return SPENDING_CATEGORIES;
      };
      this.isValidCategory = function(category) {
        return SPENDING_CATEGORIES.indexOf(category) !== -1;
      };
      this.mapToCategory = function(transaction) {
        if (transaction.category && this.isValidCategory(transaction.category)) {
          return transaction.category;
        }
        return 'Miscellaneous';
      };
    }]);
})();