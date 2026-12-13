(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardAggregationFactory', [function() {
      return {
        aggregateMetrics: function(cards) {
          var totalCards = cards.length;
          var totalCreditLimit = 0;
          var totalOutstanding = 0;
          var totalMonthlySpend = 0;
          cards.forEach(function(card) {
            totalCreditLimit += card.creditLimit || 0;
            totalOutstanding += card.outstandingAmount || 0;
            totalMonthlySpend += card.monthlySpend || 0;
          });
          return {
            totalCards: totalCards,
            totalCreditLimit: totalCreditLimit,
            totalOutstanding: totalOutstanding,
            totalAvailableCredit: totalCreditLimit - totalOutstanding,
            totalMonthlySpend: totalMonthlySpend
          };
        }
      };
    }]);
})();