(function() {
  'use strict';
  angular.module('dashboard.module').factory('KpiCalculationFactory', [function() {
    return {
      calculateKPIs: function(cards) {
        if (!cards || !cards.length) {
          return {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0,
            cards: [],
            lastUpdated: new Date()
          };
        }
        var kpi = {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          cards: cards,
          lastUpdated: new Date()
        };
        cards.forEach(function(card) {
          kpi.totalMonthlySpend += card.monthlySpend || 0;
          kpi.totalCreditLimit += card.totalCreditLimit || 0;
          kpi.totalAvailableCredit += card.availableCredit || 0;
          kpi.totalOutstandingAmount += card.outstandingAmount || 0;
        });
        return kpi;
      }
    };
  }]);
})();