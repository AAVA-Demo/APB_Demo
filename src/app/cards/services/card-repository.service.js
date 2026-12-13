(function() {
  'use strict';
  angular.module('cardManagement')
    .service('CardRepositoryService', ['CreditCardDataFactory', '$q', CardRepositoryService]);
  function CardRepositoryService(CreditCardDataFactory, $q) {
    let cachedCards = null;
    this.getAllCards = function() {
      if (cachedCards) {
        return $q.resolve(angular.copy(cachedCards));
      }
      return CreditCardDataFactory.query()
        .then(function(cards) {
          cachedCards = cards;
          return angular.copy(cachedCards);
        });
    };
    this.getCardById = function(cardId) {
      if (cachedCards) {
        const card = cachedCards.find(c => c.cardId === cardId);
        if (card) {
          return $q.resolve(angular.copy(card));
        }
      }
      return CreditCardDataFactory.getCardById(cardId);
    };
    this.clearCache = function() {
      cachedCards = null;
    };
  }
})();