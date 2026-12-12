(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIAggregationService', KPIAggregationService);
  KPIAggregationService.$inject = [];
  function KPIAggregationService() {
    var vm = this;
    vm.calculateKPIs = calculateKPIs;
    function calculateKPIs(cards) {
      if (!cards || !Array.isArray(cards) || cards.length === 0) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
      }
      return cards.reduce(function(kpis, card) {
        kpis.monthlySpend += card.monthlySpend || 0;
        kpis.totalCreditLimit += card.creditLimit || 0;
        kpis.availableCredit += card.availableCredit || 0;
        kpis.outstandingAmount += card.outstandingAmount || 0;
        return kpis;
      }, {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0
      });
    }
  }
})();