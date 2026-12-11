(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['CardManagementService', '$scope', '$filter', '$routeParams', '$location', function(CardManagementService, $scope, $filter, $routeParams, $location) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.loading = true;
      vm.error = null;
      vm.filterText = '';
      vm.selectedCards = [];
      vm.init = function() {
        if ($routeParams.cardId) {
          vm.loadCardDetails($routeParams.cardId);
        } else {
          vm.loadCards();
        }
      };
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getUserCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.loadCardDetails = function(cardId) {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getCardDetails(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        $location.path('/cards/' + cardId);
      };
      vm.backToList = function() {
        $location.path('/cards');
      };
      vm.toggleCardSelection = function(card) {
        const index = vm.selectedCards.findIndex(function(c) { return c.cardId === card.cardId; });
        if (index > -1) {
          vm.selectedCards.splice(index, 1);
        } else {
          if (vm.selectedCards.length < 4) {
            vm.selectedCards.push(card);
          }
        }
      };
      vm.isCardSelected = function(card) {
        return vm.selectedCards.some(function(c) { return c.cardId === card.cardId; });
      };
      vm.clearComparison = function() {
        vm.selectedCards = [];
      };
      vm.getFilteredCards = function() {
        if (!vm.filterText) {
          return vm.cards;
        }
        return $filter('filter')(vm.cards, vm.filterText);
      };
      vm.init();
    }]);
})();