(function() {
  'use strict';
  angular.module('cardManagement.module')
    .controller('CardManagementController', ['CardRepositoryService', '$scope', '$filter', function(CardRepositoryService, $scope, $filter) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        cardType: '',
        issuer: '',
        sortBy: 'creditLimit'
      };
      vm.loadCards = function() {
        vm.loading = true;
        CardRepositoryService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.filteredCards = cards;
          vm.loading = false;
          vm.applyFilters();
        }).catch(function(error) {
          vm.error = 'Failed to load cards';
          vm.loading = false;
        });
      };
      vm.applyFilters = function() {
        var filtered = vm.cards;
        if (vm.filters.cardType) {
          filtered = $filter('filter')(filtered, { cardType: vm.filters.cardType });
        }
        if (vm.filters.issuer) {
          filtered = $filter('filter')(filtered, { issuer: vm.filters.issuer });
        }
        if (vm.filters.sortBy) {
          filtered = $filter('orderBy')(filtered, vm.filters.sortBy, true);
        }
        vm.filteredCards = filtered;
      };
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.clearSelection = function() {
        vm.selectedCard = null;
      };
      vm.loadCards();
    }]);
})();