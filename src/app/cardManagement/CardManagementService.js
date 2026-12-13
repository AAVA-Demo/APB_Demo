(function() {
  'use strict';
  angular.module('cardManagement').service('CardManagementService', ['CreditCardDataFactory', 'UserProfileService', '$q', function(CreditCardDataFactory, UserProfileService, $q) {
    let cachedCards = null;
    this.getUserCards = function() {
      if (cachedCards) {
        return $q.resolve(cachedCards);
      }
      return UserProfileService.getUserProfile().then(function(profile) {
        return CreditCardDataFactory.fetchCardsByIds(profile.linkedCardIds);
      }).then(function(cards) {
        cachedCards = cards;
        return cards;
      });
    };
    this.getCardById = function(cardId) {
      if (cachedCards) {
        const card = cachedCards.find(function(c) { return c.cardId === cardId; });
        if (card) return $q.resolve(card);
      }
      return CreditCardDataFactory.fetchCardById(cardId);
    };
  }]);
})();