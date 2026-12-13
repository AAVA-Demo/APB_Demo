(function() {
  'use strict';
  angular.module('multiCardModule')
    .factory('CardInfoFactory', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('cardInfoCache', { capacity: 100 });
      return {
        cacheCards: function(cards) {
          cache.put('userCards', cards);
          cards.forEach(function(card) {
            cache.put(card.cardId, card);
          });
        },
        getCardById: function(cardId) {
          return cache.get(cardId);
        },
        getAllCards: function() {
          return cache.get('userCards') || [];
        },
        clearCache: function() {
          cache.removeAll();
        }
      };
    }]);
})();