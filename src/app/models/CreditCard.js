(function() {
  'use strict';
  window.CreditCard = class CreditCard {
    constructor(data) {
      this.cardId = data.cardId;
      this.cardNumber = data.cardNumber;
      this.cardType = data.cardType;
      this.issuer = data.issuer;
      this.creditLimit = data.creditLimit;
      this.currentBalance = data.currentBalance;
      this.availableCredit = data.availableCredit;
      this.outstandingAmount = data.outstandingAmount;
      this.monthlySpend = data.monthlySpend;
    }
  };
})();