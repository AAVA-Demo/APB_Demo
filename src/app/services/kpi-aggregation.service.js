(function() {
  'use strict';
  angular.module('creditCardApp').factory('KPIAggregationService', [function() {
    return {
      aggregateKPIs: function(cards) {
        if (!cards || !Array.isArray(cards)) {
          return { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0 };
        }
        return cards.reduce(function(acc, card) {
          acc.totalMonthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          acc.totalOutstanding += card.outstandingAmount || 0;
          return acc;
        }, { totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstanding: 0 });
      }
    };
  }]);
})();