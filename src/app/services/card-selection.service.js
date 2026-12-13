(function() {
  'use strict';
  angular.module('creditCard.services')
    .service('CardSelectionService', [function() {
      this.selectedCardId = null;
      this.cards = [];
      this.setCards = function(cards) {
        this.cards = cards;
        if (cards.length > 0 && !this.selectedCardId) {
          this.selectedCardId = cards[0].cardId;
        }
      };
      this.selectCard = function(cardId) {
        this.selectedCardId = cardId;
      };
      this.getSelectedCard = function() {
        return this.cards.find(c => c.cardId === this.selectedCardId);
      };
    }]);
})();