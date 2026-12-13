(function() {
  'use strict';
  angular.module('creditCard.management')
    .service('CardManagementService', ['CardDataAggregationService', 'UserProfileFactory', 'SecureStorageService', 'AuthFactory', function(CardDataAggregationService, UserProfileFactory, SecureStorageService, AuthFactory) {
      this.getUserCards = function() {
        var userId = AuthFactory.getUserId();
        if (!userId) {
          return Promise.reject('User not authenticated');
        }
        var cached = SecureStorageService.getCachedCards(userId);
        if (cached) {
          return Promise.resolve(cached);
        }
        return CardDataAggregationService.fetchCardData(userId).then(function(cards) {
          SecureStorageService.cacheCards(userId, cards);
          return cards;
        });
      };
      this.getCardById = function(cardId) {
        return this.getUserCards().then(function(cards) {
          return cards.find(function(c) { return c.cardId === cardId; });
        });
      };
    }]);
})();