(function() {
  'use strict';
  angular.module('app.transactions')
  .filter('transactionFilter', [function() {
    return function(transactions, filters) {
      if (!transactions || !filters) return transactions;
      return transactions.filter(function(txn) {
        if (filters.searchText && txn.description.toLowerCase().indexOf(filters.searchText.toLowerCase()) === -1) return false;
        if (filters.category && txn.category !== filters.category) return false;
        if (filters.minAmount && txn.amount < filters.minAmount) return false;
        if (filters.maxAmount && txn.amount > filters.maxAmount) return false;
        return true;
      });
    };
  }]);
})();