angular.module('cardManagement')
  .service('CardManagementService', ['CardRepositoryFactory', '$q', function(CardRepositoryFactory, $q) {
    var cachedCards = [];
    var selectedCardId = null;
    this.fetchUserCards = function(userId) {
      return CardRepositoryFactory.getCards(userId).then(function(cards) {
        cachedCards = cards;
        return cards;
      });
    };
    this.getCachedCards = function() {
      return cachedCards;
    };
    this.selectCard = function(cardId) {
      selectedCardId = cardId;
      return CardRepositoryFactory.getCardSpend(cardId).then(function(spend) {
        return CardRepositoryFactory.getCardById(cardId).then(function(card) {
          return { card: card, spend: spend };
        });
      });
    };
    this.getSelectedCardId = function() {
      return selectedCardId;
    };
  }]);