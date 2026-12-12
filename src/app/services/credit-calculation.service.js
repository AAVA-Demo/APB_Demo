(function() {
  'use strict';
  angular.module('creditCardApp').service('CreditCalculationService', [function() {
    this.calculateAggregates = function(cards) {
      let totalCreditLimit = 0;
      let totalOutstanding = 0;
      let totalMonthlySpend = 0;
      cards.forEach(card => {
        totalCreditLimit += card.creditLimit || 0;
        totalOutstanding += card.outstandingAmount || 0;
        totalMonthlySpend += card.monthlySpend || 0;
      });
      const availableCredit = totalCreditLimit - totalOutstanding;
      return {
        monthlySpend: totalMonthlySpend,
        totalCreditLimit: totalCreditLimit,
        availableCredit: availableCredit,
        outstandingAmount: totalOutstanding,
        lastUpdated: new Date()
      };
    };
  }]);
})();