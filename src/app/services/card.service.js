(function() {
  'use strict';
  angular.module('creditCardApp').service('CardService', ['CardRepositoryFactory', 'TransactionDataFactory', '$q', function(CardRepositoryFactory, TransactionDataFactory, $q) {
    var self = this;
    self.selectedCard = null;
    self.getAllCards = function(userId) {
      return CardRepositoryFactory.fetchCards({ userId: userId }).$promise;
    };
    self.getCardDetails = function(cardId) {
      return CardRepositoryFactory.getCard({ cardId: cardId }).$promise;
    };
    self.getCardSpending = function(cardId) {
      return TransactionDataFactory.getCardSpending({ cardId: cardId }).$promise;
    };
    self.selectCard = function(card) {
      self.selectedCard = card;
    };
    self.getSelectedCard = function() {
      return self.selectedCard;
    };
  }]);
})();