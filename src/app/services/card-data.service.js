(function() {
  'use strict';
  angular.module('creditCardApp').service('CardDataService', ['CardApiService', 'EncryptionService', '$cacheFactory', function(CardApiService, EncryptionService, $cacheFactory) {
    var self = this;
    var cache = $cacheFactory('cardCache');
    self.getAllCards = function() {
      var cached = cache.get('cards');
      if (cached && (Date.now() - cached.timestamp < 300000)) {
        return Promise.resolve(cached.data);
      }
      return CardApiService.fetchCards().then(function(cards) {
        var decryptedCards = cards.map(function(card) {
          card.cardNumber = EncryptionService.decrypt(card.cardNumber);
          return card;
        });
        cache.put('cards', {data: decryptedCards, timestamp: Date.now()});
        return decryptedCards;
      });
    };
    self.getCardSpend = function(cardId) {
      return CardApiService.fetchCardSpend(cardId);
    };
  }]);
})();