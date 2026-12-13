(function() {
  'use strict';
  angular.module('transactionModule')
    .filter('transactionFilter', [function() {
      return function(transactions, filters) {
        if (!transactions) return [];
        return transactions.filter(txn => {
          if (filters.cardId && txn.cardId !== filters.cardId) return false;
          if (filters.startDate) {
            const txnDate = new Date(txn.transactionDate);
            const startDate = new Date(filters.startDate);
            if (txnDate < startDate) return false;
          }
          if (filters.endDate) {
            const txnDate = new Date(txn.transactionDate);
            const endDate = new Date(filters.endDate);
            if (txnDate > endDate) return false;
          }
          if (filters.minAmount && txn.amount < parseFloat(filters.minAmount)) return false;
          if (filters.maxAmount && txn.amount > parseFloat(filters.maxAmount)) return false;
          return true;
        });
      };
    }]);
})();