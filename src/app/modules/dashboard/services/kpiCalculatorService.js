(function() {
  'use strict';
  angular.module('dashboardModule')
    .service('kpiCalculatorService', [function() {
      this.calculateKPIs = function(cardData) {
        if (!cardData || !Array.isArray(cardData)) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            lastRefreshed: new Date()
          };
        }
        const kpis = cardData.reduce(function(acc, card) {
          acc.monthlySpend += card.currentMonthSpend || 0;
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
        kpis.lastRefreshed = new Date();
        return kpis;
      };
    }]);
})();