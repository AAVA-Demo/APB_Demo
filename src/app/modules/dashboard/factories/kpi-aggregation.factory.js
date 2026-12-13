(function() {
  'use strict';
  angular.module('creditCard.dashboard')
    .factory('KpiAggregationFactory', KpiAggregationFactory);
  KpiAggregationFactory.$inject = [];
  function KpiAggregationFactory() {
    return {
      aggregateCards: function(cards) {
        if (!cards || !cards.length) {
          return {
            monthlySpend: 0,
            totalCreditLimit: 0,
            availableCredit: 0,
            outstandingAmount: 0
          };
        }
        return cards.reduce(function(acc, card) {
          acc.monthlySpend += card.currentMonthSpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.availableCredit += card.availableCredit || 0;
          acc.outstandingAmount += card.outstandingBalance || 0;
          return acc;
        }, {
          monthlySpend: 0,
          totalCreditLimit: 0,
          availableCredit: 0,
          outstandingAmount: 0
        });
      }
    };
  }
})();