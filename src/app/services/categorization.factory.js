(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CategorizationFactory', [function() {
      var categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      return {
        categorize: function(transactions) {
          return transactions.map(function(t) {
            if (!t.category || categories.indexOf(t.category) === -1) {
              t.category = 'Miscellaneous';
            }
            return t;
          });
        },
        getCategories: function() {
          return categories;
        }
      };
    }]);
})();