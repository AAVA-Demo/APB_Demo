(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardManagementService', ['$q', 'CardAggregationFactory', 'UserProfileService', 'CardFilterService', CardManagementService]);
  function CardManagementService($q, CardAggregationFactory, UserProfileService, CardFilterService) {
    var self = this;
    self.loadAllCards = function(userId) {
      return CardAggregationFactory.fetchUserCards(userId)
        .then(function(cards) {
          var sortedCards = self.sortCards(cards);
          return {
            cards: sortedCards,
            totalCards: sortedCards.length,
            activeCards: sortedCards.filter(function(c) { return c.status === 'active'; }).length
          };
        });
    };
    self.getCardDetails = function(cardId) {
      return CardAggregationFactory.fetchCardDetails(cardId);
    };
    self.sortCards = function(cards) {
      return cards.sort(function(a, b) {
        if (a.status === 'active' && b.status !== 'active') return -1;
        if (a.status !== 'active' && b.status === 'active') return 1;
        return (b.currentMonthSpend || 0) - (a.currentMonthSpend || 0);
      });
    };
    self.selectCard = function(cardId) {
      return self.getCardDetails(cardId);
    };
  }
})();