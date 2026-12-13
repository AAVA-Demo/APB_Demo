(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .filter('transactionFilter', [function() {
      return function(transactions, filters) {
        if (!transactions || !filters) return transactions;
        return transactions.filter(function(txn) {
          var matchCategory = !filters.category || txn.category === filters.category;
          var matchDateFrom = !filters.dateFrom || new Date(txn.transactionDate) >= new Date(filters.dateFrom);
          var matchDateTo = !filters.dateTo || new Date(txn.transactionDate) <= new Date(filters.dateTo);
          return matchCategory && matchDateFrom && matchDateTo;
        });
      };
    }]);
})();