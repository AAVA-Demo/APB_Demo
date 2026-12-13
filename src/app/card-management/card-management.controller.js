(function() {
  'use strict';
  angular.module('creditCardApp.cardManagement')
    .controller('CardManagementController', ['$scope', '$routeParams', 'CardManagementService', 'CardDetailsService', function($scope, $routeParams, CardManagementService, CardDetailsService) {
      var vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardDetails = null;
      vm.loading = true;
      vm.error = null;
      vm.loadCards = function() {
        vm.loading = true;
        vm.error = null;
        CardManagementService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
            if ($routeParams.cardId) {
              vm.selectCard($routeParams.cardId);
            } else if (cards.length > 0) {
              vm.selectCard(cards[0].cardId);
            }
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        var card = vm.cards.find(function(c) { return c.cardId === cardId; });
        if (!card) return;
        vm.selectedCard = card;
        CardDetailsService.getCardDetails(cardId)
          .then(function(details) {
            vm.selectedCardDetails = details;
          })
          .catch(function(error) {
            vm.error = 'Failed to load card details.';
          });
      };
      vm.loadCards();
    }]);
})();