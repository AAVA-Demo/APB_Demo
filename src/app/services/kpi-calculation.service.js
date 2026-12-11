(function() {
  'use strict';
  angular.module('creditCardApp').service('KPICalculationService', [KPICalculationService]);
  function KPICalculationService() {
    var vm = this;
    vm.calculateKPIs = function(cards) {
      if (!cards || cards.length === 0) {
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
      cards.forEach(function(card) {
        kpis.totalMonthlySpend += card.monthlySpend || 0;
        kpis.totalCreditLimit += card.creditLimit || 0;
        kpis.totalAvailableCredit += card.availableCredit || 0;
        kpis.totalOutstanding += card.balance || 0;
      });
      return kpis;
    };
  }
})();