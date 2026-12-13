(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('CardManagementController', ['$scope', 'CardAggregationService', function($scope, CardAggregationService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      vm.comparisonMode = false;
      vm.comparisonCards = [];
      
      vm.init = function() {
        vm.loadCards();
      };
      
      vm.loadCards = function() {
        vm.loading = true;
        CardAggregationService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load cards';
            vm.loading = false;
          });
      };
      
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.comparisonMode = false;
      };
      
      vm.clearSelection = function() {
        vm.selectedCard = null;
      };
      
      vm.toggleComparison = function(card) {
        var idx = vm.comparisonCards.indexOf(card);
        if (idx > -1) {
          vm.comparisonCards.splice(idx, 1);
        } else {
          if (vm.comparisonCards.length < 3) {
            vm.comparisonCards.push(card);
          }
        }
      };
      
      vm.isInComparison = function(card) {
        return vm.comparisonCards.indexOf(card) > -1;
      };
      
      vm.enableComparisonMode = function() {
        vm.comparisonMode = true;
        vm.selectedCard = null;
      };
      
      vm.clearComparison = function() {
        vm.comparisonCards = [];
        vm.comparisonMode = false;
      };
      
      vm.refreshCards = function() {
        CardAggregationService.refreshCache().then(function(cards) {
          vm.cards = cards;
        });
      };
      
      vm.init();
    }]);
})();