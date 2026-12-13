(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['CardManagementService', '$scope', '$filter', CardManagementController]);

  function CardManagementController(CardManagementService, $scope, $filter) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.loading = true;
    vm.error = null;
    vm.showComparison = false;
    var userId = 'user123';

    vm.init = function() {
      vm.loading = true;
      CardManagementService.getUserCards(userId)
        .then(function(cards) {
          vm.cards = cards.map(function(card) {
            card.metrics = CardManagementService.calculateMetrics(card);
            return card;
          });
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards.';
          vm.loading = false;
        });
    };

    vm.toggleCardSelection = function(card) {
      var index = vm.selectedCards.indexOf(card);
      if (index > -1) {
        vm.selectedCards.splice(index, 1);
      } else {
        vm.selectedCards.push(card);
      }
    };

    vm.compareCards = function() {
      if (vm.selectedCards.length >= 2) {
        vm.showComparison = true;
      }
    };

    vm.closeComparison = function() {
      vm.showComparison = false;
      vm.selectedCards = [];
    };

    vm.init();
  }
})();