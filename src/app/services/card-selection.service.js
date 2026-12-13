(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSelectionService', ['$rootScope', function($rootScope) {
      const self = this;
      let selectedCardId = null;
      self.selectCard = function(cardId) {
        selectedCardId = cardId;
        $rootScope.$broadcast('card:selected', { cardId: cardId });
      };
      self.getSelectedCardId = function() {
        return selectedCardId;
      };
    }]);
})();