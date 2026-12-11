(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').controller('CardManagementController', ['$scope', 'CardDetailsFactory', 'CardSelectionService', function($scope, CardDetailsFactory, CardSelectionService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardSelectionService.selectCard(card.cardId);
    };
    vm.isSelected = function(card) {
      return vm.selectedCard && vm.selectedCard.cardId === card.cardId;
    };
    function loadCards() {
      vm.loading = true;
      CardDetailsFactory.getCards().then(function(data) {
        vm.cards = data;
        if (vm.cards.length > 0 && !vm.selectedCard) {
          vm.selectCard(vm.cards[0]);
        }
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards. Please try again.';
        vm.loading = false;
      });
    }
    loadCards();
    $scope.$on('card:changed', function(event, cardId) {
      console.log('Card changed to:', cardId);
    });
  }]);
})();