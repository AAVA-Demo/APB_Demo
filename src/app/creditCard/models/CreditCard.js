(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCard', [function() {
    function CreditCard(data) {
      this.cardId = data.cardId || '';
      this.userId = data.userId || '';
      this.cardNumber = data.cardNumber || '';
      this.cardType = data.cardType || '';
      this.cardHolderName = data.cardHolderName || '';
      this.creditLimit = data.creditLimit || 0;
      this.currentBalance = data.currentBalance || 0;
      this.expiryDate = data.expiryDate || '';
      this.isActive = data.isActive !== undefined ? data.isActive : true;
    }
    CreditCard.prototype.getAvailableCredit = function() {
      return this.creditLimit - this.currentBalance;
    };
    CreditCard.prototype.getUtilizationRate = function() {
      if (this.creditLimit === 0) return 0;
      return ((this.currentBalance / this.creditLimit) * 100).toFixed(2);
    };
    CreditCard.prototype.getMaskedNumber = function() {
      if (this.cardNumber.length < 4) return this.cardNumber;
      return '**** **** **** ' + this.cardNumber.slice(-4);
    };
    return CreditCard;
  }]);
})();