(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardListController', ['CardManagementService', '$scope', function(CardManagementService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.selectedCard = null;

    function loadCards() {
      vm.loading = true;
      CardManagementService.getAllCards().then(cards => {
        vm.cards = cards;
        vm.loading = false;
      }).catch(() => {
        vm.loading = false;
      });
    }

    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };

    vm.clearSelection = function() {
      vm.selectedCard = null;
    };

    loadCards();
  }]);
})();