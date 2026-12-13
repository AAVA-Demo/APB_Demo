(function() {
  'use strict';
  angular.module('creditCardModule').service('CardManagementService', ['CardDataFactory', 'UserProfileService', '$q', function(CardDataFactory, UserProfileService, $q) {
    var self = this;
    var cachedCards = null;
    self.getAllCards = function() {
      if (cachedCards) {
        return $q.resolve(cachedCards);
      }
      return UserProfileService.getUserProfile().then(function(profile) {
        var cardIds = profile.cardIds || [];
        return CardDataFactory.fetchCards(cardIds);
      }).then(function(cards) {
        var enrichedCards = cards.map(function(card) {
          card.availableCredit = card.creditLimit - card.currentBalance;
          return card;
        });
        cachedCards = enrichedCards;
        return enrichedCards;
      });
    };
    self.clearCache = function() {
      cachedCards = null;
    };
  }]);
})();