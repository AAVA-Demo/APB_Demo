(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .factory('KPICalculationFactory', [function() {
      return {
        calculateKPIs: function(cards) {
          if (!cards || cards.length === 0) {
            return {
              monthlySpend: 0,
              totalCreditLimit: 0,
              totalAvailableCredit: 0,
              totalOutstanding: 0,
              cardCount: 0,
              lastUpdated: new Date()
            };
          }
          const totalCreditLimit = cards.reduce(function(sum, card) {
            return sum + (card.creditLimit || 0);
          }, 0);
          const totalAvailableCredit = cards.reduce(function(sum, card) {
            return sum + (card.availableCredit || 0);
          }, 0);
          const totalOutstanding = cards.reduce(function(sum, card) {
            return sum + (card.outstandingAmount || 0);
          }, 0);
          const monthlySpend = cards.reduce(function(sum, card) {
            return sum + (card.currentBalance || 0);
          }, 0);
          return {
            monthlySpend: monthlySpend,
            totalCreditLimit: totalCreditLimit,
            totalAvailableCredit: totalAvailableCredit,
            totalOutstanding: totalOutstanding,
            cardCount: cards.length,
            lastUpdated: new Date()
          };
        }
      };
    }]);
})();