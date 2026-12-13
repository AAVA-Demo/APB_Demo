(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardSpendAnalysisFactory', ['$filter', function($filter) {
      return {
        calculateSpendSummary: function(card) {
          if (!card) {
            return null;
          }
          const utilizationPercentage = card.creditLimit > 0 ? (card.outstandingAmount / card.creditLimit) * 100 : 0;
          return {
            cardId: card.cardId,
            totalSpend: card.monthlySpend || 0,
            monthlySpend: card.monthlySpend || 0,
            utilizationPercentage: utilizationPercentage,
            transactionCount: card.transactionCount || 0,
            lastTransactionDate: card.lastTransactionDate || null
          };
        },
        compareCards: function(cards) {
          if (!cards || cards.length === 0) {
            return [];
          }
          return cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              monthlySpend: card.monthlySpend || 0,
              utilizationPercentage: card.creditLimit > 0 ? (card.outstandingAmount / card.creditLimit) * 100 : 0,
              availableCredit: card.availableCredit || 0
            };
          });
        }
      };
    }]);
})();