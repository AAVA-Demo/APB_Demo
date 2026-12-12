(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('KPIService', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {totalMonthlySpend: 0, totalCreditLimit: 0, totalAvailableCredit: 0, totalOutstandingAmount: 0, cardCount: 0};
          }
          return {
            totalMonthlySpend: cards.reduce(function(sum, card) { return sum + (card.monthlySpend || 0); }, 0),
            totalCreditLimit: cards.reduce(function(sum, card) { return sum + (card.creditLimit || 0); }, 0),
            totalAvailableCredit: cards.reduce(function(sum, card) { return sum + (card.availableCredit || 0); }, 0),
            totalOutstandingAmount: cards.reduce(function(sum, card) { return sum + (card.outstandingAmount || 0); }, 0),
            cardCount: cards.length
          };
        }
      };
    }]);
})();