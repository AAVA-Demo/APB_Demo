(function() {
  'use strict';
  angular.module('creditCardApp').factory('TransactionService', ['TransactionDataFactory', 'CategoryClassificationService', '$q', function(TransactionDataFactory, CategoryClassificationService, $q) {
    function getTransactions() {
      return TransactionDataFactory.fetchTransactions().then(function(transactions) {
        return CategoryClassificationService.classifyTransactions(transactions);
      });
    }

    return {
      getTransactions: getTransactions
    };
  }]);
})();