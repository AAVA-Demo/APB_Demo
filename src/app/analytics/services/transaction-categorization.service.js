(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .service('TransactionCategorizationService', TransactionCategorizationService);
  function TransactionCategorizationService() {
    var vm = this;
    vm.categorizeTransactions = function(transactions) {
      return transactions.map(function(txn) {
        if (!txn.category || txn.category === '') {
          txn.category = 'Miscellaneous';
        }
        return txn;
      });
    };
  }
})();