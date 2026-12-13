(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CreditCardDataService', ['CreditCardRepository', '$q', function(CreditCardRepository, $q) {
      const self = this;
      self.cards = [];
      
      self.getAllCards = function() {
        return CreditCardRepository.fetchCards().then(function(cards) {
          self.cards = cards;
          return cards;
        });
      };
      
      self.getCardById = function(cardId) {
        return CreditCardRepository.getCardById(cardId);
      };
      
      self.refreshCards = function() {
        CreditCardRepository.clearCache();
        return self.getAllCards();
      };
    }]);
})();