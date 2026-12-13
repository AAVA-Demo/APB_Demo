(function() {
  'use strict';
  angular.module('app.transactions')
    .filter('transactionFilter', [function() {
      return function(transactions, filters) {
        if (!transactions || transactions.length === 0) {
          return [];
        }
        return transactions.filter(function(txn) {
          if (filters.searchTerm && filters.searchTerm.length > 0) {
            var term = filters.searchTerm.toLowerCase();
            var matchesMerchant = txn.merchantName.toLowerCase().indexOf(term) !== -1;
            var matchesAmount = String(txn.amount).indexOf(term) !== -1;
            var matchesCategory = txn.category.toLowerCase().indexOf(term) !== -1;
            if (!matchesMerchant && !matchesAmount && !matchesCategory) {
              return false;
            }
          }
          if (filters.category && txn.category !== filters.category) {
            return false;
          }
          if (filters.startDate) {
            var txnDate = new Date(txn.transactionDate);
            var startDate = new Date(filters.startDate);
            if (txnDate < startDate) {
              return false;
            }
          }
          if (filters.endDate) {
            var txnDate = new Date(txn.transactionDate);
            var endDate = new Date(filters.endDate);
            if (txnDate > endDate) {
              return false;
            }
          }
          return true;
        });
      };
    }]);
})();