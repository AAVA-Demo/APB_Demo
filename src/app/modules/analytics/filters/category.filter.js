(function() {
  'use strict';
  angular.module('app.analytics')
    .filter('categoryFilter', [function() {
      return function(transactions, selectedCategory) {
        if (!selectedCategory || selectedCategory === 'All') {
          return transactions;
        }
        return transactions.filter(function(txn) {
          return txn.category === selectedCategory;
        });
      };
    }]);
})();