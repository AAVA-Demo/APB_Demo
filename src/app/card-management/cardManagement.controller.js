(function() {
  'use strict';
  angular.module('creditCard.management')
    .controller('CardManagementController', ['$scope', '$routeParams', '$location', 'CardManagementService', 'TransactionService', function($scope, $routeParams, $location, CardManagementService, TransactionService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.comparison = null;
      vm.trends = null;
      vm.loading = true;
      vm.error = null;
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards || [];
            vm.cards.forEach(function(card) {
              card.utilizationPercentage = CardManagementService.calculateUtilization(card);
            });
            vm.comparison = CardManagementService.getCardComparison(vm.cards);
            vm.loading = false;
            if ($routeParams.cardId) {
              vm.loadCardDetail($routeParams.cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        $location.path('/card-management/' + cardId);
      };
      vm.loadCardDetail = function(cardId) {
        CardManagementService.getCardById(cardId)
          .then(function(card) {
            vm.selectedCard = card;
            vm.selectedCard.utilizationPercentage = CardManagementService.calculateUtilization(card);
            return TransactionService.getCardSpendTrends(cardId);
          })
          .then(function(trends) {
            vm.trends = trends;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details. Please try again.';
          });
      };
      vm.backToList = function() {
        $location.path('/card-management');
      };
      vm.loadCards();
    }]);
})();