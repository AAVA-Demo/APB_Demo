(function() {
  'use strict';
  angular.module('cardManagement')
    .service('cardManagementService', ['cardMasterDataService', 'userAuthService', '$q', '$cacheFactory', function(cardMasterDataService, userAuthService, $q, $cacheFactory) {
      var cache = $cacheFactory('cardCache');
      var CACHE_KEY = 'userCards';
      var CACHE_TTL = 600000;

      this.getUserCards = function() {
        var cachedData = cache.get(CACHE_KEY);
        if (cachedData && (Date.now() - cachedData.timestamp < CACHE_TTL)) {
          return $q.resolve(cachedData.data);
        }

        return userAuthService.getUserCardAssociations()
          .then(function(associations) {
            var cardPromises = associations.cardIds.map(function(cardId) {
              return cardMasterDataService.fetchCardDetails(cardId);
            });
            return $q.all(cardPromises);
          })
          .then(function(cards) {
            cache.put(CACHE_KEY, {
              data: cards,
              timestamp: Date.now()
            });
            return cards;
          });
      };

      this.getCardById = function(cardId) {
        var cachedData = cache.get(CACHE_KEY);
        if (cachedData) {
          var card = cachedData.data.find(function(c) { return c.cardId === cardId; });
          if (card) {
            return $q.resolve(card);
          }
        }
        return cardMasterDataService.fetchCardDetails(cardId);
      };
    }]);
})();