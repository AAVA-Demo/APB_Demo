(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardManagementService', ['$q', 'CardDataFactory', 'CreditCardModel', function($q, CardDataFactory, CreditCardModel) {
      let cachedCards = null;
      this.getAllCards = function(forceRefresh) {
        if (cachedCards && !forceRefresh) {
          return $q.resolve(cachedCards);
        }
        return CardDataFactory.fetchCards().then(function(cards) {
          cachedCards = cards.map(card => new CreditCardModel(card));
          return cachedCards;
        });
      };
      this.getCardById = function(cardId) {
        return this.getAllCards().then(function(cards) {
          return cards.find(card => card.cardId === cardId);
        });
      };
    }]);
})();