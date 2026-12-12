(function() {
  'use strict';
  angular.module('cardManagement')
    .controller('CardManagementController', ['$scope', '$q', 'CardDetailsService', 'TransactionService', function($scope, $q, CardDetailsService, TransactionService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.cards = [];
      vm.selectedCard = null;
      vm.selectedCardSpend = null;
      vm.init = function() {
        CardDetailsService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load credit cards. Please try again later.';
            vm.loading = false;
          });
      };
      vm.selectCard = function(cardId) {
        vm.selectedCard = null;
        vm.selectedCardSpend = null;
        $q.all([
          CardDetailsService.getCardDetails(cardId),
          TransactionService.getCardSpend(cardId)
        ])
        .then(function(results) {
          vm.selectedCard = results[0];
          vm.selectedCardSpend = results[1];
        })
        .catch(function(error) {
          vm.error = 'Failed to load card details. Please try again.';
        });
      };
      vm.isSelected = function(cardId) {
        return vm.selectedCard && vm.selectedCard.cardId === cardId;
      };
      vm.init();
    }]);
})();