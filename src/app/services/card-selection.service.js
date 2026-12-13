(function() {
  'use strict';
  angular.module('creditCardApp').service('CardSelectionService', CardSelectionService);
  CardSelectionService.$inject = ['$rootScope'];
  function CardSelectionService($rootScope) {
    var selectedCardId = null;
    this.selectCard = function(cardId) {
      selectedCardId = cardId;
      $rootScope.$broadcast('card:selected', cardId);
    };
    this.getSelectedCard = function() {
      return selectedCardId;
    };
  }
})();