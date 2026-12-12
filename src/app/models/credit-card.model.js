(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CreditCardModel', [function() {
      class CreditCard {
        constructor(data) {
          this.cardId = data.cardId || '';
          this.cardNumber = data.cardNumber || '';
          this.cardType = data.cardType || '';
          this.cardHolderName = data.cardHolderName || '';
          this.creditLimit = data.creditLimit || 0;
          this.currentBalance = data.currentBalance || 0;
          this.availableCredit = data.availableCredit || (data.creditLimit - data.currentBalance);
          this.expiryDate = data.expiryDate || '';
          this.isActive = data.isActive !== undefined ? data.isActive : true;
        }
      }
      return CreditCard;
    }]);
})();