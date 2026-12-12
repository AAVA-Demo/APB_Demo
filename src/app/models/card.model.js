(function() {
  'use strict';
  angular.module('creditCardApp').factory('Card', [function() {
    class Card {
      constructor(data) {
        this.id = data.id;
        this.cardNumber = data.cardNumber;
        this.cardType = data.cardType;
        this.cardholderName = data.cardholderName;
        this.creditLimit = data.creditLimit;
        this.availableCredit = data.availableCredit;
        this.outstandingBalance = data.outstandingBalance;
        this.status = data.status;
        this.expiryDate = new Date(data.expiryDate);
        this.monthlySpend = data.monthlySpend || 0;
      }
      getUtilizationPercentage() {
        return this.creditLimit > 0 ? ((this.outstandingBalance / this.creditLimit) * 100).toFixed(2) : 0;
      }
      isActive() {
        return this.status === 'Active';
      }
    }
    return Card;
  }]);
})();