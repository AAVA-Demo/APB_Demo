(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCard', [function() {
    function CreditCard(data) {
      this.id = data.id || '';
      this.cardNumber = data.cardNumber || '';
      this.cardHolderName = data.cardHolderName || '';
      this.cardType = data.cardType || '';
      this.creditLimit = data.creditLimit || 0;
      this.outstandingBalance = data.outstandingBalance || 0;
      this.availableCredit = data.availableCredit || 0;
      this.status = data.status || 'Active';
      this.expiryDate = data.expiryDate ? new Date(data.expiryDate) : null;
      this.lastFourDigits = data.lastFourDigits || '';
    }
    return CreditCard;
  }]);
})();