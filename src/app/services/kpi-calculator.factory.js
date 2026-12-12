(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPICalculatorFactory', [function() {
      return {
        calculateKPIs: function(cardData) {
          if (!cardData || !cardData.cards || !Array.isArray(cardData.cards)) {
            return {
              totalMonthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0
            };
          }
          var kpis = {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0
          };
          cardData.cards.forEach(function(card) {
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