(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('categoryFilter', [function() {
      return function(transactions, selectedCategory) {
        if (!selectedCategory) {
          return transactions;
        }
        var filtered = [];
        angular.forEach(transactions, function(txn) {
          if (txn.category === selectedCategory) {
            filtered.push(txn);
          }
        });
        return filtered;
      };
    }]);
})();