(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('TransactionDataService', ['TransactionService', function(TransactionService) {
      this.getTransactions = function(userId, dateRange) {
        return TransactionService.getTransactions(userId);
      };
    }]);
})();