(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('cardListController', ['$scope', 'cardManagementService', function($scope, cardManagementService) {
      const vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.portfolio = {};
      vm.loading = true;
      vm.filterStatus = 'All';
      vm.filterCreditThreshold = 0;
      function loadCards() {
        cardManagementService.getUserCards().then(function(data) {
          vm.cards = data.cards;
          vm.portfolio = data.portfolio;
          vm.filteredCards = vm.cards;
          $scope.cards = vm.cards;
          $scope.portfolio = vm.portfolio;
          vm.loading = false;
        }).catch(function(error) {
          console.error('Error loading cards:', error);
          vm.loading = false;
        });
      }
      vm.filterCards = function(status) {
        vm.filterStatus = status;
        applyFilters();
      };
      vm.filterByCredit = function(threshold) {
        vm.filterCreditThreshold = threshold;
        applyFilters();
      };
      function applyFilters() {
        vm.filteredCards = vm.cards.filter(card => {
          let match = true;
          if (vm.filterStatus !== 'All' && card.status !== vm.filterStatus) {
            match = false;
          }
          if (vm.filterCreditThreshold > 0 && card.availableCredit < vm.filterCreditThreshold) {
            match = false;
          }
          return match;
        });
        $scope.cards = vm.filteredCards;
      }
      loadCards();
    }]);
})();