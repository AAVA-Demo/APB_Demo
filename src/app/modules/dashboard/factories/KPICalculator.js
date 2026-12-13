(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('KPICalculator', [function() {
      return {
        computeKPIs: function(cards) {
          if (!cards || !Array.isArray(cards) || cards.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: 0
            };
          }
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0,
            cardCount: cards.length
          };
          cards.forEach(function(card) {
            kpis.totalMonthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.totalAvailableCredit += card.availableCredit || 0;
            kpis.totalOutstandingAmount += card.outstandingAmount || 0;
          });
          return kpis;
        }
      };
    }]);
})();