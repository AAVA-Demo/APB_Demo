(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('KPIService', [function() {
      var self = this;

      self.calculateKPIs = function(cards) {
        if (!cards || cards.length === 0) {
          return {
            totalMonthlySpend: 0,
            totalCreditLimit: 0,
            totalAvailableCredit: 0,
            totalOutstandingAmount: 0,
            cardCount: 0
          };
        }
        return cards.reduce(function(acc, card) {
          acc.totalMonthlySpend += card.monthlySpend || 0;
          acc.totalCreditLimit += card.creditLimit || 0;
          acc.totalAvailableCredit += card.availableCredit || 0;
          acc.totalOutstandingAmount += card.outstandingAmount || 0;
          acc.cardCount++;
          return acc;
        }, {
          totalMonthlySpend: 0,
          totalCreditLimit: 0,
          totalAvailableCredit: 0,
          totalOutstandingAmount: 0,
          cardCount: 0
        });
      };
    }]);
})();