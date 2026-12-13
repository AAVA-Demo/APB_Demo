(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardDataService', ['CardAPIFactory', '$q', '$cacheFactory', function(CardAPIFactory, $q, $cacheFactory) {
      const self = this;
      const cache = $cacheFactory('cardDataCache');
      const ALL_CARDS_KEY = 'allCards';
      self.getAllCards = function() {
        const cached = cache.get(ALL_CARDS_KEY);
        if (cached) {
          return $q.resolve(cached);
        }
        return CardAPIFactory.fetchAllCards().then(function(cards) {
          cache.put(ALL_CARDS_KEY, cards);
          cards.forEach(function(card) {
            cache.put('card_' + card.cardId, card);
          });
          return cards;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
      self.getCardDetails = function(cardId) {
        const cached = cache.get('card_' + cardId);
        if (cached) {
          return $q.resolve(cached);
        }
        return CardAPIFactory.fetchCardDetails(cardId).then(function(card) {
          cache.put('card_' + cardId, card);
          return card;
        }).catch(function(error) {
          return $q.reject(error);
        });
      };
    }]);
})();