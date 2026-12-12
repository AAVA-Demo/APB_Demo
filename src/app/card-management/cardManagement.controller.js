(function() {
  'use strict';
  angular.module('cardManagement').controller('CardManagementController', ['$scope', 'CardManagementService', function($scope, CardManagementService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparison = null;
    vm.loading = true;
    CardManagementService.getAllCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
    });
    vm.toggleCardSelection = function(card) {
      const idx = vm.selectedCards.indexOf(card);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card);
      }
    };
    vm.compareCards = function() {
      if (vm.selectedCards.length >= 2) {
        vm.comparison = CardManagementService.compareCards(vm.selectedCards);
      }
    };
  }]);
})();