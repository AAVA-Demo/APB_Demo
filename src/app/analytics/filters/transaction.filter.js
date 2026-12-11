(function() {
  'use strict';
  angular.module('creditCardApp').filter('transactionFilter', [transactionFilter]);
  function transactionFilter() {
    return function(transactions, criteria) {
      if (!criteria) return transactions;
      return transactions.filter(function(txn) {
        var match = true;
        if (criteria.category && txn.category !== criteria.category) match = false;
        if (criteria.minAmount && txn.amount < criteria.minAmount) match = false;
        if (criteria.maxAmount && txn.amount > criteria.maxAmount) match = false;
        return match;
      });
    };
  }
})();