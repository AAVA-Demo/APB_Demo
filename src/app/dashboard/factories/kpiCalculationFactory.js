(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('KpiCalculationFactory', [function() {
      return {
        calculateKPIs: function(cardArray) {
          if (!cardArray || !Array.isArray(cardArray) || cardArray.length === 0) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              cardCount: 0
            };
          }
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: cardArray.length
          };
          cardArray.forEach(function(card) {
            kpis.totalMonthlySpend += card.monthlySpend || 0;
            kpis.totalCreditLimit += card.creditLimit || 0;
            kpis.totalAvailableCredit += card.availableCredit || 0;
            kpis.totalOutstanding += card.outstandingAmount || 0;
          });
          return kpis;
        }
      };
    }]);
})();