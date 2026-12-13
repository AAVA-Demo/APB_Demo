(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .filter('categoryFilter', [function() {
      return function(transactions, selectedCategory) {
        if (!selectedCategory) {
          return transactions;
        }
        return transactions.filter(function(txn) {
          return txn.category === selectedCategory;
        });
      };
    }]);
})();