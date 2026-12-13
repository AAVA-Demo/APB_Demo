(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionFilterService', [function() {
    return {
      applyFilters: function(transactions, criteria) {
        if (!transactions || !Array.isArray(transactions)) {
          return [];
        }
        return transactions.filter(function(txn) {
          if (criteria.cardIds && criteria.cardIds.length > 0 && criteria.cardIds.indexOf(txn.cardId) === -1) {
            return false;
          }
          if (criteria.dateFrom && new Date(txn.date) < new Date(criteria.dateFrom)) {
            return false;
          }
          if (criteria.dateTo && new Date(txn.date) > new Date(criteria.dateTo)) {
            return false;
          }
          if (criteria.amountMin && txn.amount < criteria.amountMin) {
            return false;
          }
          if (criteria.amountMax && txn.amount > criteria.amountMax) {
            return false;
          }
          if (criteria.merchantName && txn.merchant.toLowerCase().indexOf(criteria.merchantName.toLowerCase()) === -1) {
            return false;
          }
          return true;
        });
      }
    };
  }]);
})();