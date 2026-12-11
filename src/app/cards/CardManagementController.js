(function() {
  'use strict';
  angular.module('creditCardApp').controller('CardManagementController', ['$scope', '$location', 'CardManagementService', 'AuthService', function($scope, $location, CardManagementService, AuthService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.loading = true;
    vm.error = null;
    vm.userId = AuthService.getCurrentUserId();
    vm.sortBy = 'creditLimit';
    vm.filterStatus = 'Active';
    vm.selectCard = function(card) {
      vm.selectedCard = card;
    };
    vm.sortCards = function(sortBy) {
      vm.sortBy = sortBy;
      vm.cards = CardManagementService.sortCards(vm.cards, sortBy);
    };
    vm.filterCards = function(status) {
      vm.filterStatus = status;
      loadCards();
    };
    function loadCards() {
      vm.loading = true;
      CardManagementService.getUserCards(vm.userId).then(function(cards) {
        vm.cards = cards;
        if (vm.filterStatus) {
          vm.cards = CardManagementService.filterCardsByStatus(vm.cards, vm.filterStatus);
        }
        vm.cards = CardManagementService.sortCards(vm.cards, vm.sortBy);
        vm.loading = false;
      }, function(error) {
        vm.error = 'Failed to load credit cards';
        vm.loading = false;
      });
    }
    loadCards();
  }]);
})();