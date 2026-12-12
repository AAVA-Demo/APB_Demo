(function() {
  'use strict';
  angular.module('creditCardApp').factory('CardDetail', [function() {
    class CardDetail {
      constructor(data) {
        this.cardId = data.cardId || '';
        this.cardNumber = data.cardNumber || '';
        this.cardType = data.cardType || '';
        this.bankName = data.bankName || '';
        this.creditLimit = data.creditLimit || 0;
        this.availableCredit = data.availableCredit || 0;
        this.outstandingBalance = data.outstandingBalance || 0;
        this.monthlySpend = data.monthlySpend || 0;
        this.utilizationRate = data.utilizationRate || 0;
        this.spendBreakdown = data.spendBreakdown || {};
      }
      getUtilization() {
        if (this.creditLimit === 0) return 0;
        return ((this.creditLimit - this.availableCredit) / this.creditLimit * 100).toFixed(2);
      }
    }
    return CardDetail;
  }]);
})();