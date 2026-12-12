(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardModel', [function() {
      function Card(data) {
        this.cardId = data.cardId || '';
        this.cardNumber = data.cardNumber || '';
        this.cardHolderName = data.cardHolderName || '';
        this.cardType = data.cardType || '';
        this.bankName = data.bankName || '';
        this.creditLimit = data.creditLimit || 0;
        this.currentBalance = data.currentBalance || 0;
        this.availableCredit = data.availableCredit || 0;
        this.utilizationPercent = data.utilizationPercent || 0;
        this.monthlySpend = data.monthlySpend || 0;
        this.lastTransactionDate = data.lastTransactionDate || null;
      }
      return Card;
    }]);
})();