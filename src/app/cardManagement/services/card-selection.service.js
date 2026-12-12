(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .service('CardSelectionService', [function() {
      var selectedCardId = null;
      var selectedCard = null;
      this.selectCard = function(cardId, card) {
        selectedCardId = cardId;
        selectedCard = card;
      };
      this.getSelectedCard = function() {
        return selectedCard;
      };
      this.getSelectedCardId = function() {
        return selectedCardId;
      };
      this.clearSelection = function() {
        selectedCardId = null;
        selectedCard = null;
      };
    }]);
})();