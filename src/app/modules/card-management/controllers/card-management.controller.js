(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['CardManagementService', '$scope', function(CardManagementService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparison = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      var index = vm.selectedCards.indexOf(card);
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        vm.selectedCards.push(card);
      }
      if (vm.selectedCards.length >= 2) {
        vm.comparison = CardManagementService.compareCards(vm.selectedCards);
      } else {
        vm.comparison = null;
      }
    };
    vm.isSelected = function(card) {
      return vm.selectedCards.indexOf(card) > -1;
    };
    function init() {
      CardManagementService.loadUserCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load cards';
        vm.loading = false;
      });
    }
    init();
  }]);
})();