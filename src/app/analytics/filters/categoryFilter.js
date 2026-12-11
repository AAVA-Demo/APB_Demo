(function() {
  'use strict';
  angular.module('analyticsModule').filter('categoryFilter', [function() {
    return function(transactions, category) {
      if (!category || category === 'All') {
        return transactions;
      }
      return transactions.filter(function(t) {
        return t.category === category;
      });
    };
  }]);
})();