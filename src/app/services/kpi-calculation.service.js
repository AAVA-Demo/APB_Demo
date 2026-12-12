(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KpiCalculationService', KpiCalculationService);
  function KpiCalculationService() {
    var self = this;
    self.calculateKpis = function(cards) {
      var kpis = {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0,
        lastUpdated: new Date()
      };
      if (!cards || cards.length === 0) {
        return kpis;
      }
      cards.forEach(function(card) {
        kpis.monthlySpend += card.monthlySpend || 0;
        kpis.totalCreditLimit += card.creditLimit || 0;
        kpis.outstandingAmount += card.outstandingAmount || 0;
      });
      kpis.availableCredit = kpis.totalCreditLimit - kpis.outstandingAmount;
      return kpis;
    };
  }
})();