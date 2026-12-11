(function() {
  'use strict';
  angular.module('creditCardApp').service('TransactionSearchService', [TransactionSearchService]);
  function TransactionSearchService() {
    var vm = this;
    vm.filterTransactions = function(transactions, criteria) {
      if (!criteria) return transactions;
      return transactions.filter(function(txn) {
        var match = true;
        if (criteria.category && txn.category !== criteria.category) match = false;
        if (criteria.minAmount && txn.amount < criteria.minAmount) match = false;
        if (criteria.maxAmount && txn.amount > criteria.maxAmount) match = false;
        if (criteria.startDate && new Date(txn.transactionDate) < new Date(criteria.startDate)) match = false;
        if (criteria.endDate && new Date(txn.transactionDate) > new Date(criteria.endDate)) match = false;
        return match;
      });
    };
  }
})();