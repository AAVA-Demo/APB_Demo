(function() {
  'use strict';
  angular.module('creditCardApp').service('KPICalculationService', [function() {
    var self = this;
    self.calculateKPIs = function(cardData) {
      if (!cardData || !Array.isArray(cardData)) {
        return {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          creditUtilization: 0,
          lastUpdated: new Date()
        };
      }
      var kpis = cardData.reduce(function(acc, card) {
        acc.totalMonthlySpend += card.monthlySpend || 0;
        acc.totalCreditLimit += card.creditLimit || 0;
        acc.totalAvailableCredit += card.availableCredit || 0;
        acc.totalOutstanding += card.outstandingAmount || 0;
        return acc;
      }, {
        totalMonthlySpend: 0,
        totalCreditLimit: 0,
        totalAvailableCredit: 0,
        totalOutstanding: 0
      });
      kpis.creditUtilization = kpis.totalCreditLimit > 0 ? (kpis.totalOutstanding / kpis.totalCreditLimit) * 100 : 0;
      kpis.lastUpdated = new Date();
      return kpis;
    };
  }]);
})();