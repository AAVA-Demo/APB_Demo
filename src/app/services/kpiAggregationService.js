(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('kpiAggregationService', [function() {
      var service = {
        calculateKPIs: calculateKPIs
      };
      return service;
      function calculateKPIs(cardSummaries) {
        if (!cardSummaries || cardSummaries.length === 0) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0
          };
        }
        var kpis = {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        };
        cardSummaries.forEach(function(card) {
          kpis.monthlySpend += card.currentMonthSpend || 0;
          kpis.totalCreditLimit += card.creditLimit || 0;
          kpis.availableCredit += card.availableCredit || 0;
          kpis.outstandingAmount += card.outstandingAmount || 0;
        });
        return kpis;
      }
    }]);
})();