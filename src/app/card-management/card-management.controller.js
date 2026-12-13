(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', '$filter', 'CardManagementService', function($scope, $filter, CardManagementService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.selectedCardAnalysis = null;
      vm.filterCriteria = { type: 'all', utilizationThreshold: 0 };
      vm.init = function() {
        CardManagementService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.applyFilter();
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load cards. Please try again.';
          vm.loading = false;
        });
      };
      vm.selectCard = function(card) {
        angular.forEach(vm.cards, function(c) {
          c.selected = false;
        });
        card.selected = true;
        vm.selectedCard = card;
        vm.loading = true;
        CardManagementService.getCardSpendAnalysis(card.cardId).then(function(analysis) {
          vm.selectedCardAnalysis = analysis;
          $scope.selectedCardAnalysis = analysis;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load card analysis.';
          vm.loading = false;
        });
      };
      vm.applyFilter = function() {
        vm.filteredCards = $filter('cardFilter')(vm.cards, vm.filterCriteria);
      };
      vm.refresh = function() {
        vm.loading = true;
        vm.error = null;
        vm.selectedCard = null;
        vm.selectedCardAnalysis = null;
        CardManagementService.getAllCards(true).then(function(cards) {
          vm.cards = cards;
          vm.applyFilter();
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to refresh cards.';
          vm.loading = false;
        });
      };
      vm.init();
    }]);
})();