(function() {
  'use strict';
  angular.module('creditCardApp').factory('Transaction', [function() {
    class Transaction {
      constructor(data) {
        this.id = data.id;
        this.cardId = data.cardId;
        this.date = new Date(data.date);
        this.amount = data.amount;
        this.category = data.category;
        this.description = data.description;
        this.merchant = data.merchant;
      }
    }
    return Transaction;
  }]);
})();