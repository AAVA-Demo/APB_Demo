(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('kpiCalculationService', [function() {
      this.calculateKPIs = function(cardSummaries) {
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
        cardSummaries.forEach(function(card) {
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.outstandingAmount || 0;
        });
        kpis.monthlySpend = cardSummaries.reduce(function(sum, card) {
          return sum + (card.currentBalance || 0);
        }, 0);
        return kpis;
      };
    }]);
})();