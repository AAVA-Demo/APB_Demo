(function() {
  'use strict';
  angular.module('app.cardManagement').controller('CardManagementController', ['$scope', 'CardManagementService', function($scope, CardManagementService) {
    const vm = this;
    vm.cards = [];
    vm.selectedCard = null;
    vm.trends = [];
    vm.transactions = [];
    vm.comparison = [];
    vm.loading = true;
    vm.showComparison = false;
    vm.selectCard = function(card) {
      vm.selectedCard = card;
      CardManagementService.getCardTransactions(card.cardId).then(txns => {
        vm.transactions = txns;
      });
    };
    vm.toggleComparison = function() {
      vm.showComparison = !vm.showComparison;
      if (vm.showComparison) {
        vm.comparison = CardManagementService.compareCards(vm.cards, vm.trends);
      }
    };
    CardManagementService.getCardsWithTrends().then(data => {
      vm.cards = data.cards;
      vm.trends = data.trends;
      vm.transactions = data.transactions;
      vm.loading = false;
      if (vm.cards.length > 0) {
        vm.selectCard(vm.cards[0]);
      }
    }).catch(err => {
      vm.loading = false;
      vm.error = 'Failed to load card data';
    });
  }]);
})();