(function() {
  'use strict';
  angular.module('app.transactions')
    .filter('dateRange', [function() {
      return function(transactions, startDate, endDate) {
        if (!startDate || !endDate) return transactions;
        return _.filter(transactions, function(txn) {
          return txn.transactionDate >= startDate && txn.transactionDate <= endDate;
        });
      };
    }]);
})();