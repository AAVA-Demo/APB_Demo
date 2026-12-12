(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionModel', [function() {
      function Transaction(data) {
        this.transactionId = data.transactionId || '';
        this.cardId = data.cardId || '';
        this.amount = data.amount || 0;
        this.category = data.category || 'Miscellaneous';
        this.merchant = data.merchant || '';
        this.transactionDate = data.transactionDate || new Date();
        this.description = data.description || '';
      }
      return Transaction;
    }]);
})();