(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('categoryFilter', [function() {
      return function(transactions, category) {
        if (!category) {
          return transactions;
        }
        return transactions.filter(function(txn) {
          return txn.category === category;
        });
      };
    }]);
})();