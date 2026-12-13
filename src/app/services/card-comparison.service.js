(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardComparisonService', [function() {
      this.compareCards = function(cards) {
        if (!cards || cards.length === 0) {
          return { cards: [], comparisonCriteria: [], comparisonResults: {} };
        }
        const comparisonCriteria = [
          'creditLimit',
          'availableCredit',
          'outstandingAmount',
          'monthlySpend',
          'utilizationRate'
        ];
        const comparisonResults = {};
        cards.forEach(card => {
          card.utilizationRate = card.creditLimit > 0 
            ? ((card.outstandingAmount / card.creditLimit) * 100).toFixed(2)
            : 0;
        });
        comparisonResults.highestCreditLimit = cards.reduce((max, card) => 
          card.creditLimit > max.creditLimit ? card : max, cards[0]);
        comparisonResults.lowestUtilization = cards.reduce((min, card) => 
          parseFloat(card.utilizationRate) < parseFloat(min.utilizationRate) ? card : min, cards[0]);
        comparisonResults.highestSpend = cards.reduce((max, card) => 
          card.monthlySpend > max.monthlySpend ? card : max, cards[0]);
        return {
          cards: cards,
          comparisonCriteria: comparisonCriteria,
          comparisonResults: comparisonResults
        };
      };
    }]);
})();