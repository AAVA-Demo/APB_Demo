(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPICalculatorFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              utilizationPercentage: 0
            };
          }
          const kpis = cards.reduce(function(acc, card) {
            acc.totalMonthlySpend += card.monthlySpend || 0;
            acc.totalCreditLimit += card.totalLimit || 0;
            acc.totalAvailableCredit += card.availableCredit || 0;
            acc.totalOutstanding += card.outstandingAmount || 0;
            return acc;
          }, {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          });
          kpis.utilizationPercentage = kpis.totalCreditLimit > 0 
            ? ((kpis.totalOutstanding / kpis.totalCreditLimit) * 100).toFixed(2)
            : 0;
          return kpis;
        }
      };
    }]);
})();