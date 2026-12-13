(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .factory('CardSelectionFactory', [function() {
      var selectedCardId = null;
      var selectedCard = null;
      return {
        selectCard: function(cardId) {
          selectedCardId = cardId;
        },
        getSelectedCardId: function() {
          return selectedCardId;
        },
        setSelectedCard: function(card) {
          selectedCard = card;
        },
        getSelectedCard: function() {
          return selectedCard;
        }
      };
    }]);
})();