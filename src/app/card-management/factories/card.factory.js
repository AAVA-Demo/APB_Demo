(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .factory('CardFactory', [function() {
      function Card(data) {
        this.cardId = data.cardId;
        this.cardType = data.cardType;
        this.issuer = data.issuer;
        this.lastFourDigits = data.lastFourDigits;
        this.cardholderName = data.cardholderName;
        this.creditLimit = data.creditLimit;
        this.availableCredit = data.availableCredit;
        this.outstandingAmount = data.outstandingAmount;
        this.monthlySpend = data.currentMonthSpend || data.monthlySpend;
        this.status = data.status;
        this.expiryDate = data.expiryDate;
        this.isSelected = data.isSelected || false;
      }
      Card.prototype.getUtilizationRate = function() {
        if (this.creditLimit === 0) return 0;
        return ((this.outstandingAmount / this.creditLimit) * 100).toFixed(2);
      };
      Card.prototype.getMaskedNumber = function() {
        return '**** **** **** ' + this.lastFourDigits;
      };
      return Card;
    }]);
})();