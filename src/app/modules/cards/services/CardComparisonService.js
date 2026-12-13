(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardComparisonService', ['$q', 'CardTransactionService', function($q, CardTransactionService) {
      const self = this;
      self.compareCards = function(cards) {
        if (!cards || cards.length === 0) {
          return $q.resolve({cards: [], highestUtilization: null, lowestUtilization: null, totalSpendAcrossCards: 0});
        }
        const promises = cards.map(function(card) {
          return CardTransactionService.getCardSpending(card.cardId)
            .then(function(spending) {
              return Object.assign({}, card, {spending: spending});
            })
            .catch(function() {
              return Object.assign({}, card, {spending: {monthlySpend: 0, utilizationRate: 0}});
            });
        });
        return $q.all(promises)
          .then(function(cardsWithSpending) {
            const sorted = cardsWithSpending.slice().sort(function(a, b) {
              return (b.spending.utilizationRate || 0) - (a.spending.utilizationRate || 0);
            });
            const totalSpend = cardsWithSpending.reduce(function(sum, card) {
              return sum + (card.spending.monthlySpend || 0);
            }, 0);
            return {
              cards: cardsWithSpending,
              highestUtilization: sorted[0] || null,
              lowestUtilization: sorted[sorted.length - 1] || null,
              totalSpendAcrossCards: totalSpend
            };
          });
      };
    }]);
})();