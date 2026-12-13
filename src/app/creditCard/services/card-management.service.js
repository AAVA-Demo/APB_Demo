(function() {
  'use strict';
  angular.module('creditCardModule').service('CardManagementService', ['CardDataFactory', 'AuthService', function(CardDataFactory, AuthService) {
    var self = this;
    var cachedCards = null;
    self.getAllCards = function() {
      if (cachedCards) {
        return Promise.resolve(cachedCards);
      }
      return CardDataFactory.fetchCards().then(function(response) {
        cachedCards = response.data;
        return cachedCards;
      });
    };
    self.getCardById = function(cardId) {
      return self.getAllCards().then(function(cards) {
        return cards.find(function(card) {
          return card.cardId === cardId;
        });
      });
    };
    self.clearCache = function() {
      cachedCards = null;
    };
  }]);
})();