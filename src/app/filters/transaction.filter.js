(function() {
  'use strict';
  angular.module('creditCardApp')
    .filter('transactionFilter', [function() {
      return function(transactions, criteria) {
        if (!transactions || !criteria) {
          return transactions;
        }
        return transactions.filter(function(txn) {
          if (criteria.dateFrom && new Date(txn.transactionDate) < new Date(criteria.dateFrom)) {
            return false;
          }
          if (criteria.dateTo && new Date(txn.transactionDate) > new Date(criteria.dateTo)) {
            return false;
          }
          if (criteria.minAmount !== undefined && criteria.minAmount !== null && txn.amount < criteria.minAmount) {
            return false;
          }
          if (criteria.maxAmount !== undefined && criteria.maxAmount !== null && txn.amount > criteria.maxAmount) {
            return false;
          }
          if (criteria.category && txn.category !== criteria.category) {
            return false;
          }
          if (criteria.merchantName && txn.merchantName.toLowerCase().indexOf(criteria.merchantName.toLowerCase()) === -1) {
            return false;
          }
          return true;
        });
      };
    }]);
})();