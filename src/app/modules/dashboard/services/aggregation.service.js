(function() {
  'use strict';
  angular.module('dashboard.module')
    .service('AggregationService', [function() {
      this.aggregateBalances = function(balances) {
        if (!balances || !Array.isArray(balances)) {
          return {
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstanding: 0,
            cardCount: 0
          };
        }
        return balances.reduce(function(acc, card) {
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          acc.totalOutstanding += (card.creditLimit - card.availableCredit) || 0;
          acc.cardCount++;
          return acc;
        }, {
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstanding: 0,
          cardCount: 0
        });
      };
    }]);
})();