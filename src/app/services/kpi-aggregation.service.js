(function() {
  'use strict';
  angular.module('creditCardApp').service('KPIAggregationService', [function() {
    this.calculateKPIs = function(cards) {
      if (!cards || !cards.length) {
        return {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0
        };
      }
      return cards.reduce(function(acc, card) {
        acc.totalMonthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.totalAvailableCredit += card.availableCredit || 0;
        acc.totalOutstandingAmount += card.outstandingAmount || 0;
        return acc;
      }, {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstandingAmount: 0
      });
    };
  }]);
})();