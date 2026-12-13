(function() {
  'use strict';
  angular.module('cardManagementModule').controller('CardManagementController', ['CardManagementService', 'TransactionService', '$scope', function(CardManagementService, TransactionService, $scope) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.spendTrends = [];
    vm.loading = true;
    vm.error = null;
    vm.selectCard = (card) => {
      vm.selectedCard = card;
      TransactionService.getCardSpendTrends(card.cardId).then(trends => {
        vm.spendTrends = trends;
      }).catch(() => {
        vm.spendTrends = [];
      });
    };
    CardManagementService.getAllCards().then(cards => {
      vm.cards = cards;
      vm.loading = false;
      if (cards.length > 0) vm.selectCard(cards[0]);
    }).catch(err => {
      vm.error = 'Failed to load credit cards';
      vm.loading = false;
    });
  }]);
})();