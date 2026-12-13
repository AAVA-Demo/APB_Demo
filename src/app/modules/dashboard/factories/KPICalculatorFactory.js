(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('KPICalculatorFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstandingAmount: 0,
              cardCount: 0
            };
          }
          var kpi = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0,
            cardCount: cards.length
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