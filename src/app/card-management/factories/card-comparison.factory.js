(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .factory('CardComparisonFactory', [function() {
      return {
        compare: function(cards) {
          const metrics = cards.map(function(card) {
            const utilization = card.creditLimit > 0 ? ((card.creditLimit - card.availableCredit) / card.creditLimit * 100).toFixed(2) : 0;
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              cardType: card.cardType,
              creditLimit: card.creditLimit,
              utilization: utilization,
              monthlySpend: card.currentMonthSpend || 0,
              outstandingBalance: card.outstandingBalance || 0
            };
          });
          return {
            cardIds: cards.map(function(c) { return c.cardId; }),
            metrics: metrics
          };
        }
      };
    }]);
})();