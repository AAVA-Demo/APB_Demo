(function() {
  'use strict';
  angular.module('creditCard.multiCard')
    .controller('MultiCardController', ['$scope', 'CardDataService', 'CardComparisonService', function($scope, CardDataService, CardComparisonService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCards = [];
      vm.comparison = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedCardDetails = null;
      vm.loadCards = function() {
        vm.loading = true;
        CardDataService.getAllUserCards().then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load credit cards';
          vm.loading = false;
        });
      };
      vm.toggleCardSelection = function(card) {
        var idx = vm.selectedCards.indexOf(card);
        if (idx > -1) {
          vm.selectedCards.splice(idx, 1);
        } else {
          vm.selectedCards.push(card);
        }
        if (vm.selectedCards.length > 0) {
          vm.comparison = CardComparisonService.compareCards(vm.selectedCards);
        } else {
          vm.comparison = null;
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.indexOf(card) > -1;
      };
      vm.viewCardDetails = function(card) {
        vm.selectedCardDetails = card;
      };
      vm.closeCardDetails = function() {
        vm.selectedCardDetails = null;
      };
      vm.loadCards();
    }]);
})();