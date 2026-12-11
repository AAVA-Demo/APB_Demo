(function() {
  'use strict';
  angular.module('creditCardApp.dashboard').service('KPIService', [function() {
    this.calculateKPIs = function(cardsSummary) {
      if (!cardsSummary || !Array.isArray(cardsSummary)) {
        return {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0,
          lastUpdated: new Date()
        };
      }
      var kpis = cardsSummary.reduce(function(acc, card) {
        acc.monthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.availableCredit += card.availableCredit || 0;
        acc.outstandingAmount += card.outstandingAmount || 0;
        return acc;
      }, {
        monthlySpend: 0,
        totalCreditLimit: 0,
        availableCredit: 0,
        outstandingAmount: 0
      });
      kpis.lastUpdated = new Date();
      return kpis;
    };
  }]);
})();