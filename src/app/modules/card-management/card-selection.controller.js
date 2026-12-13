(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardSelectionController', ['CardManagementService', '$scope', '$routeParams', CardSelectionController]);
  function CardSelectionController(CardManagementService, $scope, $routeParams) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = selectCard;
    init();
    function init() {
      loadCards();
    }
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          $scope.cards = cards;
          vm.loading = false;
          if ($routeParams.cardId) {
            selectCard($routeParams.cardId);
          }
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }
    function selectCard(cardId) {
      CardManagementService.getCardDetails(cardId)
        .then(function(cardDetails) {
          vm.selectedCard = cardDetails;
          $scope.selectedCard = cardDetails;
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details.';
        });
    }
  }
})();