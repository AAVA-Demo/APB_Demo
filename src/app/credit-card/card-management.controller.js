(function() {
  'use strict';
  angular.module('creditCardModule').controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CreditCardDataFactory', 'CardSelectionService', '$scope'];
  function CardManagementController(CreditCardDataFactory, CardSelectionService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCardId = null;
    vm.selectedCard = null;
    vm.loading = false;
    vm.selectCard = selectCard;
    activate();
    function activate() {
      loadCards();
      $scope.$on('card:selected', function(event, cardId) {
        vm.selectedCardId = cardId;
        vm.selectedCard = vm.cards.find(function(c) { return c.cardId === cardId; });
      });
    }
    function loadCards() {
      vm.loading = true;
      CreditCardDataFactory.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    function selectCard(cardId) {
      CardSelectionService.selectCard(cardId);
    }
  }
})();