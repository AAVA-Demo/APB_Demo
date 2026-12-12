(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('BalanceAndLimitService', [function() {
      const self = this;
      self.computeKpis = function(cardData, transactionData) {
        const totalCreditLimit = cardData.reduce(function(sum, card) { return sum + card.creditLimit; }, 0);
        const availableCredit = cardData.reduce(function(sum, card) { return sum + card.availableCredit; }, 0);
        const outstandingAmount = cardData.reduce(function(sum, card) { return sum + card.outstandingAmount; }, 0);
        return {
          monthlySpend: transactionData.totalSpend,
          totalCreditLimit: totalCreditLimit,
          availableCredit: availableCredit,
          outstandingAmount: outstandingAmount,
          lastUpdated: new Date().toISOString()
        };
      };
    }]);
})();