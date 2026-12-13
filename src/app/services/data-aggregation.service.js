(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('DataAggregationService', [function() {
      this.aggregateKpis = function(cardSummaries) {
        if (!cardSummaries || !cardSummaries.length) {
          return { monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0 };
        }
        return cardSummaries.reduce(function(acc, card) {
          acc.monthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.availableCredit += card.availableCredit || 0;
          acc.outstandingAmount += card.currentBalance || 0;
          return acc;
        }, { monthlySpend: 0, totalCreditLimit: 0, availableCredit: 0, outstandingAmount: 0 });
      };
    }]);
})();