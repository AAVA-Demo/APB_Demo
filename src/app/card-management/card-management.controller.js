(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['$scope', 'CreditCardService', 'TransactionService', function($scope, CreditCardService, TransactionService) {
    var vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.cardSpend = null;
    vm.loading = true;
    vm.error = null;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      vm.cardSpend = null;
      TransactionService.getCardSpend(card.id).then(function(spend) {
        vm.cardSpend = spend;
      }).catch(function(error) {
        vm.error = 'Failed to load card spending data';
      });
    };
    CreditCardService.getCards().then(function(cards) {
      vm.cards = cards;
      vm.loading = false;
      if (cards.length > 0) {
        vm.selectCard(cards[0]);
      }
    }).catch(function(error) {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
  }]);
})();