(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('KpiCalculatorFactory', [function() {
      return {
        calculateKpis: function(cards) {
          if (!cards || cards.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0
            };
          }
          var kpis = cards.reduce(function(acc, card) {
            acc.totalMonthlySpend += card.monthlySpend || 0;
            acc.totalCreditLimit += card.creditLimit || 0;
            acc.totalAvailableCredit += card.availableCredit || 0;
            acc.totalOutstanding += card.currentBalance || 0;
            return acc;
          }, {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          });
          return kpis;
        }
      };
    }]);
})();