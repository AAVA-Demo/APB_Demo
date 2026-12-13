(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('TransactionModel', [function() {
      function Transaction(data) {
        this.transactionId = data.transactionId || '';
        this.cardId = data.cardId || '';
        this.amount = data.amount || 0;
        this.category = data.category || 'Miscellaneous';
        this.merchantName = data.merchantName || '';
        this.transactionDate = data.transactionDate ? new Date(data.transactionDate) : new Date();
        this.description = data.description || '';
      }
      return Transaction;
    }]);
})();