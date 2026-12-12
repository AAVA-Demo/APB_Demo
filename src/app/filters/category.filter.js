(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('categoryFilter', [function() {
      return function(transactions, selectedCategories) {
        if (!selectedCategories || selectedCategories.length === 0) {
          return transactions;
        }
        return transactions.filter(function(txn) {
          return selectedCategories.indexOf(txn.category) !== -1;
        });
      };
    }]);
})();