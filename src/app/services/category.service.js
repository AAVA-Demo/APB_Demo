(function() {
  'use strict';
  angular.module('creditCardApp')
    .constant('SPENDING_CATEGORIES', [
      'Food & Dining',
      'Fuel',
      'Shopping',
      'Travel',
      'Entertainment',
      'Utilities',
      'Healthcare',
      'Education',
      'Miscellaneous'
    ])
    .service('CategoryService', ['SPENDING_CATEGORIES', function(SPENDING_CATEGORIES) {
      const self = this;
      self.getCategories = function() {
        return SPENDING_CATEGORIES;
      };
      self.isValidCategory = function(category) {
        return SPENDING_CATEGORIES.indexOf(category) !== -1;
      };
      self.classifyTransaction = function(transaction) {
        if (transaction.category && self.isValidCategory(transaction.category)) {
          return transaction.category;
        }
        return 'Miscellaneous';
      };
    }]);
})();