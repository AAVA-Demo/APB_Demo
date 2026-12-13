angular.module('creditCardApp')
  .service('CardService', ['CardDataFactory', 'TransactionService', '$q', function(CardDataFactory, TransactionService, $q) {
    var self = this;
    this.selectedCard = null;
    this.fetchUserCards = function(cardIds) {
      return CardDataFactory.getCards(cardIds);
    };
    this.setSelectedCard = function(cardId) {
      self.selectedCard = cardId;
      return TransactionService.getCardTransactions(cardId);
    };
    this.getSelectedCard = function() {
      return self.selectedCard;
    };
  }]);