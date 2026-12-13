(function() {
  'use strict';
  angular.module('creditCard.cardManagement')
    .factory('CardSelectionFactory', CardSelectionFactory);
  CardSelectionFactory.$inject = ['$rootScope'];
  function CardSelectionFactory($rootScope) {
    var cache = new Map();
    var activeCardId = null;
    return {
      cacheCards: function(cards) {
        cache.clear();
        if (cards && cards.length) {
          cards.forEach(function(card) {
            cache.set(card.cardId, card);
          });
        }
      },
      getCard: function(cardId) {
        return cache.get(cardId);
      },
      getAllCards: function() {
        return Array.from(cache.values());
      },
      setActiveCard: function(cardId) {
        activeCardId = cardId;
        $rootScope.$broadcast('cardChanged', { cardId: cardId, card: cache.get(cardId) });
      },
      getActiveCard: function() {
        return activeCardId ? cache.get(activeCardId) : null;
      },
      getActiveCardId: function() {
        return activeCardId;
      }
    };
  }
})();