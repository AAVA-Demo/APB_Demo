(function() {
  'use strict';
  angular.module('creditcard.transactions').controller('TransactionController', ['$scope', 'TransactionService', 'CreditCardService', function($scope, TransactionService, CreditCardService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.transactions = [];
    vm.cards = [];
    vm.selectedCard = null;
    vm.filterCardId = null;
    function init() {
      CreditCardService.getAllCards().then(function(cards) {
        vm.cards = cards;
        return TransactionService.getAllTransactions();
      }).then(function(transactions) {
        vm.transactions = transactions;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load transaction data';
        vm.loading = false;
      });
    }
    vm.filterByCard = function(cardId) {
      vm.filterCardId = cardId;
    };
    vm.getFilteredTransactions = function() {
      if (!vm.filterCardId) return vm.transactions;
      return vm.transactions.filter(t => t.cardId === vm.filterCardId);
    };
    init();
  }]);
})();