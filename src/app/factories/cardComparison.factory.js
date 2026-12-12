(function() {
  'use strict';
  angular.module('creditCardApp')
    .factory('CardComparisonFactory', [function() {
      return {
        calculateUtilization: function(currentBalance, creditLimit) {
          if (!creditLimit || creditLimit === 0) return 0;
          return ((currentBalance / creditLimit) * 100).toFixed(2);
        },
        compareCards: function(cards) {
          return cards.map(function(card) {
            return {
              cardId: card.cardId,
              cardNumber: card.cardNumber,
              utilization: this.calculateUtilization(card.currentBalance, card.creditLimit),
              monthlySpend: card.monthlySpend,
              availableCredit: card.availableCredit
            };
          }.bind(this));
        },
        findBestCard: function(cards, criteria) {
          if (!cards || cards.length === 0) return null;
          var sorted = cards.slice().sort(function(a, b) {
            if (criteria === 'lowestUtilization') {
              return a.utilizationPercent - b.utilizationPercent;
            } else if (criteria === 'highestAvailable') {
              return b.availableCredit - a.availableCredit;
            }
            return 0;
          });
          return sorted[0];
        }
      };
    }]);
})();