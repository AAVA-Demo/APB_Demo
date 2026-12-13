(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('kpiCalculationService', [function() {
      this.computeKPIs = function(cards) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastRefreshed: new Date()
        };
        cards.forEach(function(card) {
          kpis.monthlySpend += card.monthlySpend || 0;
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.currentBalance || 0;
        });
        return kpis;
      };
    }]);
})();