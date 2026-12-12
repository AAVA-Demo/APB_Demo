(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionProcessingService', ['TransactionDataFactory', function(TransactionDataFactory) {
      const self = this;
      self.fetchMonthlySpend = function() {
        return TransactionDataFactory.fetchMonthlyTransactions();
      };
    }]);
})();