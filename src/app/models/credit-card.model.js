(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCard', [function() {
    class CreditCard {
      constructor(data) {
        this.cardId = data.cardId || '';
        this.cardNumber = data.cardNumber || '';
        this.cardType = data.cardType || '';
        this.creditLimit = data.creditLimit || 0;
        this.availableCredit = data.availableCredit || 0;
        this.outstandingAmount = data.outstandingAmount || 0;
        this.monthlySpend = data.monthlySpend || 0;
      }
    }
    return CreditCard;
  }]);
})();