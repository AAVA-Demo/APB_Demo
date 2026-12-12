(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPICalculationService', KPICalculationService);
  KPICalculationService.$inject = [];
  function KPICalculationService() {
    this.calculateKPIs = function(cards) {
      if (!cards || cards.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0
        };
      }
      var kpis = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstandingAmount: 0
      };
      cards.forEach(function(card) {
        kpis.monthlySpend += card.currentMonthSpend || 0;
        kpis.totalCreditLimit += card.creditLimit || 0;
        kpis.totalAvailableCredit += card.availableCredit || 0;
        kpis.totalOutstandingAmount += card.outstandingAmount || 0;
      });
      return kpis;
    };
  }
})();