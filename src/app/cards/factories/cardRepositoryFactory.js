(function() {
  'use strict';
  angular.module('creditCardModule')
    .factory('CardRepositoryFactory', ['$cacheFactory', function($cacheFactory) {
      var cache = $cacheFactory('cardCache', { capacity: 50 });
      var selectedCardId = null;
      return {
        cacheCards: function(cards) {
          cache.put('allCards', cards);
        },
        getCachedCards: function() {
          return cache.get('allCards');
        },
        getCardById: function(cardId) {
          var cards = cache.get('allCards') || [];
          return cards.find(function(card) { return card.cardId === cardId; });
        },
        setSelectedCardId: function(cardId) {
          selectedCardId = cardId;
        },
        getSelectedCardId: function() {
          return selectedCardId;
        }
      };
    }]);
})();