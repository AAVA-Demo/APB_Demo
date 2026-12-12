(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .factory('KPICalculatorFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {
              monthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              cardCount: 0
            };
          }
          var monthlySpend = cards.reduce(function(sum, card) {
            return sum + (card.monthlySpend || 0);
          }, 0);
          var totalCreditLimit = cards.reduce(function(sum, card) {
            return sum + (card.totalLimit || 0);
          }, 0);
          var totalAvailableCredit = cards.reduce(function(sum, card) {
            return sum + (card.availableCredit || 0);
          }, 0);
          var totalOutstanding = cards.reduce(function(sum, card) {
            return sum + (card.outstandingAmount || 0);
          }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            cardCount: cards.length
          };
        }
      };
    }]);
})();