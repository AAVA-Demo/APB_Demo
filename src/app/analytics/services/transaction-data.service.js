(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .service('TransactionDataService', ['TransactionDataFactory', TransactionDataService]);
  function TransactionDataService(TransactionDataFactory) {
    this.getTransactions = function(months) {
      return TransactionDataFactory.query({ months: months });
    };
  }
})();