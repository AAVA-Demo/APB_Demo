(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', CardManagementController);
  CardManagementController.$inject = ['$scope', '$location', 'CreditCardService', 'CardAnalyticsService'];
  function CardManagementController($scope, $location, CreditCardService, CardAnalyticsService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparisonData = null;
    vm.loading = true;
    vm.error = null;
    vm.init = init;
    vm.loadCards = loadCards;
    vm.toggleCardSelection = toggleCardSelection;
    vm.triggerComparison = triggerComparison;
    vm.init();
    function init() {
      vm.loadCards();
    }
    function loadCards() {
      vm.loading = true;
      vm.error = null;
      var userId = 'current-user';
      CreditCardService.getUserCards(userId)
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }
    function toggleCardSelection(card) {
      var index = vm.selectedCards.indexOf(card);
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        vm.selectedCards.push(card);
      }
    }
    function triggerComparison() {
      if (vm.selectedCards.length < 2) {
        vm.error = 'Please select at least 2 cards for comparison.';
        return;
      }
      vm.comparisonData = CardAnalyticsService.compareCards(vm.selectedCards);
    }
  }
})();