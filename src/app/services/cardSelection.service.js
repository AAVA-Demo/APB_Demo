(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSelectionService', [function() {
      let selectedCardId = null;
      this.selectCard = function(cardId) {
        selectedCardId = cardId;
      };
      this.getSelectedCardId = function() {
        return selectedCardId;
      };
      this.clearSelection = function() {
        selectedCardId = null;
      };
    }]);
})();