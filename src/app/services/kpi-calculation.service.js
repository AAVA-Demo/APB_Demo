(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', KPICalculationService);
  KPICalculationService.$inject = [];
  function KPICalculationService() {
    const service = {
      calculateKPIs: calculateKPIs
    };
    return service;
    function calculateKPIs(cards) {
      if (!cards || !Array.isArray(cards) || cards.length === 0) {
        return {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          cardCount: 0
        };
      }
      return cards.reduce(function(kpis, card) {
        kpis.totalMonthlySpend += card.monthlySpend || 0;
        kpis.totalCreditLimit += card.creditLimit || 0;
        kpis.totalAvailableCredit += card.availableCredit || 0;
        kpis.totalOutstandingAmount += card.outstandingAmount || 0;
        kpis.cardCount++;
        return kpis;
      }, {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstandingAmount: 0,
        cardCount: 0
      });
    }
  }
})();