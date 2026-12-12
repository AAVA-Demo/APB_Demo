(function() {
  'use strict';
  angular.module('creditCardApp').factory('CreditCardModel', [function() {
    function CreditCardModel(data) {
      this.cardId = data.cardId || '';
      this.cardNumber = data.cardNumber || '';
      this.cardType = data.cardType || '';
      this.bankName = data.bankName || '';
      this.creditLimit = data.creditLimit || 0;
      this.currentBalance = data.currentBalance || 0;
      this.availableCredit = data.availableCredit || 0;
      this.outstandingAmount = data.outstandingAmount || 0;
      this.lastUpdated = data.lastUpdated || new Date();
    }
    CreditCardModel.prototype.getMaskedNumber = function() {
      return this.cardNumber ? '**** **** **** ' + this.cardNumber.slice(-4) : '';
    };
    CreditCardModel.prototype.getUtilization = function() {
      return this.creditLimit > 0 ? ((this.currentBalance / this.creditLimit) * 100).toFixed(2) : 0;
    };
    return CreditCardModel;
  }]);
})();