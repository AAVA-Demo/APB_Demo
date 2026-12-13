(function() {
  'use strict';
  angular.module('creditCardApp').filter('categoryFilter', [function() {
    return function(transactions, selectedCategories) {
      if (!selectedCategories || selectedCategories.length === 0) {
        return transactions;
      }
      return transactions.filter(function(t) {
        return selectedCategories.indexOf(t.category) !== -1;
      });
    };
  }]);
})();