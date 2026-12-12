(function() {
  'use strict';
  angular.module('creditCardModule').factory('CardComparisonFactory', [function() {
    return {
      computeMetrics: function(cards) {
        if (!cards || !cards.length) return [];
        return cards.map(function(card) {
          var utilizationRate = card.creditLimit > 0 ? ((card.currentBalance / card.creditLimit) * 100).toFixed(2) : 0;
          return {
            cardId: card.cardId,
            totalSpend: card.currentBalance || 0,
            utilizationRate: parseFloat(utilizationRate),
            outstandingAmount: card.currentBalance || 0
          };
        });
      }
    };
  }]);
})();