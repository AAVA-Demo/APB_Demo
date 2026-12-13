(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KpiCalculatorFactory', [function() {
      return {
        computeAggregates: function(cards) {
          var totalMonthlySpend = 0;
          var totalCreditLimit = 0;
          var totalOutstanding = 0;
          cards.forEach(function(card) {
            totalMonthlySpend += card.monthlySpend || 0;
            totalCreditLimit += card.creditLimit || 0;
            totalOutstanding += card.outstanding || card.outstandingAmount || 0;
          });
          return {
            totalMonthlySpend: totalMonthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalCreditLimit - totalOutstanding,
            totalOutstanding: totalOutstanding,
            cards: cards
          };
        }
      };
    }]);
})();