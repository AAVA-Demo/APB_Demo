(function() {
  'use strict';
  angular.module('creditCardApp')
    .service('CardSelectionService', CardSelectionService);
  CardSelectionService.$inject = ['$rootScope'];
  function CardSelectionService($rootScope) {
    var vm = this;
    var selectedCard = null;
    vm.selectCard = selectCard;
    vm.getSelectedCard = getSelectedCard;
    function selectCard(cardId) {
      selectedCard = cardId;
      $rootScope.$broadcast('card.selected', cardId);
    }
    function getSelectedCard() {
      return selectedCard;
    }
  }
})();