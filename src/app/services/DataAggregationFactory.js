(function() {
  'use strict';
  angular.module('creditCardApp').factory('DataAggregationFactory', [function() {
    return {
      computePortfolioKPIs: function(cardSummaries) {
        if (!cardSummaries || cardSummaries.length === 0) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0,
            utilizationRate: 0,
            lastRefreshed: new Date()
          };
        }
        var kpis = cardSummaries.reduce(function(acc, card) {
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
        kpis.utilizationRate = kpis.totalCreditLimit > 0 ? (kpis.outstandingAmount / kpis.totalCreditLimit * 100).toFixed(2) : 0;
        kpis.lastRefreshed = new Date();
        return kpis;
      }
    };
  }]);
})();