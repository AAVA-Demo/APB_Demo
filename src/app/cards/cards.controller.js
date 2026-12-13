(function() {
  'use strict';
  angular.module('creditCardApp.cards')
    .controller('CardsController', ['$scope', 'CardsService', '$filter', function($scope, CardsService, $filter) {
      var vm = this;
      vm.cards = [];
      vm.filteredCards = [];
      vm.selectedCard = null;
      vm.filterCriteria = '';
      vm.isLoading = false;
      vm.errorMessage = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
      };
      vm.clearSelection = function() {
        vm.selectedCard = null;
      };
      vm.applyFilter = function() {
        vm.filteredCards = $filter('cardFilter')(vm.cards, vm.filterCriteria);
      };
      function loadCards() {
        vm.isLoading = true;
        vm.errorMessage = null;
        CardsService.getAllCards().then(function(cards) {
          vm.cards = cards;
          vm.filteredCards = cards;
          vm.isLoading = false;
        }).catch(function(error) {
          vm.isLoading = false;
          vm.errorMessage = 'Failed to load cards. Please try again.';
        });
      }
      loadCards();
      $scope.$watch('vm.filterCriteria', function() {
        vm.applyFilter();
      });
    }]);
})();