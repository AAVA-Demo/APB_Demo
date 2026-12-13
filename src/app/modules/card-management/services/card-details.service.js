(function() {
  'use strict';
  angular.module('cardManagement.module')
    .service('CardDetailsService', ['ApiService', '$q', '$cacheFactory', function(ApiService, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('cardCache');
      self.getAllCards = function() {
        const cached = cache.get('allCards');
        if (cached) {
          return $q.resolve(cached);
        }
        return ApiService.get('/api/cards').then(function(cards) {
          cache.put('allCards', cards);
          return cards;
        });
      };
      self.getCardById = function(cardId) {
        const cacheKey = 'card_' + cardId;
        const cached = cache.get(cacheKey);
        if (cached) {
          return $q.resolve(cached);
        }
        return ApiService.get('/api/cards/' + cardId).then(function(card) {
          cache.put(cacheKey, card);
          return card;
        });
      };
      self.clearCache = function() {
        cache.removeAll();
      };
    }]);
})();