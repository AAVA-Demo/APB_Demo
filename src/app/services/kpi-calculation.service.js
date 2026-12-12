(function() {
  'use strict';
  angular.module('creditCardApp').service('KpiCalculationService', [function() {
    this.calculateKpis = function(cardArray) {
      if (!cardArray || cardArray.length === 0) {
        return {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: 0
        };
      }
      const kpiSummary = cardArray.reduce((acc, card) => {
        acc.totalMonthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.totalAvailableCredit += card.availableCredit || 0;
        acc.totalOutstanding += card.outstandingAmount || 0;
        return acc;
      }, {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0,
        cardCount: cardArray.length
      });
      return kpiSummary;
    };
  }]);
})();