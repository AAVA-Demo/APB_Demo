(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSelectionService', ['$rootScope', function($rootScope) {
      var selectedCard = null;
      this.selectCard = function(card) {
        selectedCard = card;
        $rootScope.$broadcast('cardSelected', card);
      };
      this.getSelectedCard = function() {
        return selectedCard;
      };
    }]);
})();