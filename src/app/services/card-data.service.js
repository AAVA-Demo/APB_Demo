(function() {
  'use strict';
  angular.module('creditCardApp').service('CardDataService', ['CardApiFactory', '$q', '$cacheFactory', function(CardApiFactory, $q, $cacheFactory) {
    var self = this;
    var cardCache = $cacheFactory('cardCache');
    self.getAllUserCards = function() {
      var cached = cardCache.get('allCards');
      if (cached) {
        return $q.resolve(cached);
      }
      return CardApiFactory.query().$promise.then(function(cards) {
        cardCache.put('allCards', cards);
        return cards;
      });
    };
    self.getCardById = function(cardId) {
      return self.getAllUserCards().then(function(cards) {
        return cards.find(function(card) {
          return card.cardId === cardId;
        });
      });
    };
    self.clearCache = function() {
      cardCache.removeAll();
    };
  }]);
})();