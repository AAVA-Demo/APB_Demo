(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').controller('CardListController', ['CardManagementService', '$scope', '$filter', function(CardManagementService, $scope, $filter) {
    var vm = this;
    vm.cards = [];
    vm.filteredCards = [];
    vm.selectedCards = [];
    vm.comparisonData = [];
    vm.loading = true;
    vm.error = null;
    vm.filterIssuer = '';
    vm.sortField = 'creditLimit';
    vm.sortOrder = 'desc';
    vm.loadCards = function() {
      vm.loading = true;
      CardManagementService.getAllCards().then(function(cards) {
        vm.cards = cards;
        vm.filteredCards = cards;
        vm.applySort();
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load cards. Please try again.';
        vm.loading = false;
      });
    };
    vm.selectCard = function(card) {
      var idx = vm.selectedCards.indexOf(card.id);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        vm.selectedCards.push(card.id);
      }
    };
    vm.isSelected = function(card) {
      return vm.selectedCards.indexOf(card.id) > -1;
    };
    vm.compareSelectedCards = function() {
      if (vm.selectedCards.length > 0) {
        vm.comparisonData = CardManagementService.compareCards(vm.cards, vm.selectedCards);
      }
    };
    vm.applyFilter = function(issuer) {
      vm.filterIssuer = issuer;
      if (issuer) {
        vm.filteredCards = vm.cards.filter(function(c) { return c.issuer === issuer; });
      } else {
        vm.filteredCards = vm.cards;
      }
      vm.applySort();
    };
    vm.applySort = function(field, order) {
      if (field) vm.sortField = field;
      if (order) vm.sortOrder = order;
      vm.filteredCards = $filter('orderBy')(vm.filteredCards, vm.sortField, vm.sortOrder === 'desc');
    };
    vm.loadCards();
  }]);
})();