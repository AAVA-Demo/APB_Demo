(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardRepositoryService', ['CardIssuerFactory', 'EncryptionService', '$q', function(CardIssuerFactory, EncryptionService, $q) {
      var cachedCards = null;
      this.getAllCards = function() {
        if (cachedCards) {
          return $q.resolve(cachedCards);
        }
        return CardIssuerFactory.fetchCardDetails().then(function(cards) {
          var maskedCards = cards.map(function(card) {
            return angular.extend({}, card, {
              cardNumber: EncryptionService.maskCardNumber(card.cardNumber)
            });
          });
          cachedCards = maskedCards;
          return maskedCards;
        });
      };
      this.getCardById = function(cardId) {
        return this.getAllCards().then(function(cards) {
          return cards.find(function(card) { return card.cardId === cardId; });
        });
      };
      this.clearCache = function() {
        cachedCards = null;
      };
    }]);
})();