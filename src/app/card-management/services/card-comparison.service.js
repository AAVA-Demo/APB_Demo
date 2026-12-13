(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardComparisonService', [CardComparisonService]);
  function CardComparisonService() {
    this.compareCards = function(cards) {
      const utilizationRanking = cards.map(function(card) {
        return {
          cardId: card.cardId,
          maskedNumber: card.maskedNumber,
          utilization: card.totalLimit > 0 ? ((card.totalLimit - card.availableCredit) / card.totalLimit * 100).toFixed(2) : 0
        };
      }).sort(function(a, b) { return b.utilization - a.utilization; });
      const availableCreditRanking = cards.map(function(card) {
        return {
          cardId: card.cardId,
          maskedNumber: card.maskedNumber,
          availableCredit: card.availableCredit
        };
      }).sort(function(a, b) { return b.availableCredit - a.availableCredit; });
      return {
        cards: cards,
        metrics: {
          utilizationRanking: utilizationRanking,
          availableCreditRanking: availableCreditRanking
        }
      };
    };
  }
})();