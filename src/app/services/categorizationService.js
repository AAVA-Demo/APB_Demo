(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('categorizationService', [function() {
      const CATEGORIES = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      this.getCategories = function() {
        return CATEGORIES;
      };
      this.categorizeTransaction = function(transaction) {
        if (transaction.category && CATEGORIES.indexOf(transaction.category) !== -1) {
          return transaction.category;
        }
        return 'Miscellaneous';
      };
    }]);
})();