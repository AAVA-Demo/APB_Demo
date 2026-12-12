(function() {
  'use strict';
  angular.module('creditCard.managementModule')
    .controller('CardManagementController', ['CardManagementService', '$scope', '$filter', function(CardManagementService, $scope, $filter) {
      const vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCards = [];
      vm.loading = true;
      vm.error = null;
      vm.showComparison = false;
      vm.filterText = '';
      vm.sortBy = 'cardNumber';
      function loadCards() {
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.filteredCards = cards;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      }
      vm.applyFilter = function() {
        vm.filteredCards = $filter('filter')(vm.cards, vm.filterText);
        vm.filteredCards = $filter('orderBy')(vm.filteredCards, vm.sortBy);
      };
      vm.toggleCardSelection = function(card) {
        const index = vm.selectedCards.indexOf(card);
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          vm.selectedCards.push(card);
        }
      };
      vm.triggerComparison = function() {
        if (vm.selectedCards.length >= 2) {
          vm.showComparison = true;
        }
      };
      vm.closeComparison = function() {
        vm.showComparison = false;
      };
      loadCards();
    }]);
})();