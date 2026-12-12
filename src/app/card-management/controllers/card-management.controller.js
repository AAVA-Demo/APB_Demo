(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['CardManagementService', '$scope', '$location', function(CardManagementService, $scope, $location) {
    var vm = this;
    vm.cards = [];
    vm.loading = true;
    vm.error = null;
    vm.searchText = '';
    vm.selectedCard = null;
    function loadCards() {
      vm.loading = true;
      CardManagementService.getUserCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load credit cards';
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