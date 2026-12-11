(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardStateService', [function() {
      var self = this;
      self.selectedCardId = null;
      self.cardList = [];
      self.setSelectedCard = function(cardId) {
        self.selectedCardId = cardId;
      };
      self.getSelectedCard = function() {
        return self.selectedCardId;
      };
      self.setCardList = function(cards) {
        self.cardList = cards;
      };
      self.getCardList = function() {
        return self.cardList;
      };
    }]);
})();