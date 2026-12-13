(function() {
  'use strict';
  angular.module('kpiDashboardModule')
    .service('FinancialAggregationService', [function() {
      this.aggregateKPIs = function(cardData) {
        var totalLimit = 0, totalOutstanding = 0;
        cardData.forEach(function(card) {
          totalLimit += card.limit;
          totalOutstanding += card.balance;
        });
        return {
          totalCreditLimit: totalLimit,
          outstandingAmount: totalOutstanding,
          availableCredit: totalLimit - totalOutstanding
        };
      };
    }]);
})();