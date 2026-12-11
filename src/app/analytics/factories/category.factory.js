(function() {
  'use strict';
  angular.module('analytics.module')
    .factory('CategoryFactory', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      return {
        getCategories: function() {
          return categories;
        },
        categorizeTransaction: function(transaction) {
          return transaction.category || 'Miscellaneous';
        }
      };
    }]);
})();