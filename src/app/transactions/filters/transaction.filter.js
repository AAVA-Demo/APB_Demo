(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .filter('transactionFilter', [function() {
      return function(transactions, criteria) {
        if (!transactions || !criteria) {
          return transactions;
        }
        return transactions.filter(function(transaction) {
          if (criteria.startDate && new Date(transaction.transactionDate) < new Date(criteria.startDate)) {
            return false;
          }
          if (criteria.endDate && new Date(transaction.transactionDate) > new Date(criteria.endDate)) {
            return false;
          }
          if (criteria.minAmount && transaction.amount < parseFloat(criteria.minAmount)) {
            return false;
          }
          if (criteria.maxAmount && transaction.amount > parseFloat(criteria.maxAmount)) {
            return false;
          }
          if (criteria.cardId && transaction.cardId !== criteria.cardId) {
            return false;
          }
          if (criteria.category && transaction.category !== criteria.category) {
            return false;
          }
          if (criteria.merchantName && transaction.merchantName.toLowerCase().indexOf(criteria.merchantName.toLowerCase()) === -1) {
            return false;
          }
          return true;
        });
      };
    }]);
})();