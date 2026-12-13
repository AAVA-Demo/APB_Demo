(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement').controller('CardManagementController', ['$scope', 'CardManagementService', 'CardComparisonService', function($scope, CardManagementService, CardComparisonService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCards = [];
    vm.comparisonData = [];
    vm.loading = true;
    vm.showComparison = false;
    vm.loadCards = function() {
      CardManagementService.getUserCards().then(function(cards) {
        vm.cards = cards;
        vm.loading = false;
      }).catch(function(error) {
        console.error('Error loading cards:', error);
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
        vm.comparisonData = CardComparisonService.generateComparison(vm.selectedCards);
        vm.showComparison = true;
      }
    };
    vm.closeComparison = function() {
      vm.showComparison = false;
      vm.selectedCards = [];
    };
    vm.loadCards();
  }]);
})();