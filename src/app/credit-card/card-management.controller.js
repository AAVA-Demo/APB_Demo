(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['CardRepositoryService', '$scope', function(CardRepositoryService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
    vm.clearSelection = function() {
      vm.selectedCard = null;
    };
    CardRepositoryService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
  }]);
})();