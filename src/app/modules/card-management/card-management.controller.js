(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['CardRepositoryFactory', 'SpendCalculationService', 'CardComparisonService', 'AuthenticationService', '$scope'];
  function CardManagementController(CardRepositoryFactory, SpendCalculationService, CardComparisonService, AuthenticationService, $scope) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparison = null;
    vm.loading = true;
    vm.error = null;
    vm.filterText = '';
    vm.toggleCardSelection = toggleCardSelection;
    vm.compareSelectedCards = compareSelectedCards;
    vm.clearComparison = clearComparison;
    function init() {
      AuthenticationService.verifyUser()
        .then(function(user) {
          return CardRepositoryFactory.getUserCards(user.userId);
        })
        .then(function(cards) {
          return SpendCalculationService.calculateCardWiseSpend(cards);
        })
        .then(function(enrichedCards) {
          vm.cards = enrichedCards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
    }
    function toggleCardSelection(card) {
      var idx = vm.selectedCards.indexOf(card);
      if (idx > -1) {
        vm.selectedCards.splice(idx, 1);
      } else {
        if (vm.selectedCards.length < 3) {
          vm.selectedCards.push(card);
        }
      }
    }
    function compareSelectedCards() {
      if (vm.selectedCards.length >= 2) {
        vm.comparison = CardComparisonService.compareCards(vm.selectedCards);
      }
    }
    function clearComparison() {
      vm.comparison = null;
      vm.selectedCards = [];
    }
    init();
  }
})();