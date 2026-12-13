(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSelectionService', CardSelectionService);
  CardSelectionService.$inject = ['$rootScope'];
  function CardSelectionService($rootScope) {
    var selectedCardId = null;
    this.selectCard = selectCard;
    this.getSelectedCardId = getSelectedCardId;
    function selectCard(cardId) {
      selectedCardId = cardId;
      $rootScope.$broadcast('cardSelected', cardId);
    }
    function getSelectedCardId() {
      return selectedCardId;
    }
  }
})();