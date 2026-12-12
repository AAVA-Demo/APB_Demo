(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardAnalyticsService', CardAnalyticsService);
  function CardAnalyticsService() {
    var service = {
      compareCards: compareCards
    };
    return service;
    function compareCards(cards) {
      if (!cards || cards.length === 0) {
        return [];
      }
      return cards.map(function(card) {
        var utilizationRate = 0;
        if (card.creditLimit > 0) {
          utilizationRate = (card.outstandingAmount / card.creditLimit) * 100;
        }
        return {
          cardId: card.cardId,
          cardLabel: card.cardType + ' ****' + card.cardNumber,
          monthlySpend: card.monthlySpend || 0,
          utilizationRate: utilizationRate,
          availableCredit: card.availableCredit || 0
        };
      });
    }
  }
})();