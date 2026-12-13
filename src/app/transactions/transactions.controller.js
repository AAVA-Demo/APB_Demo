(function() {
  'use strict';
  angular.module('creditCardApp.transactions').controller('TransactionsController', ['$scope', 'TransactionsService', 'CreditCardDataFactory', function($scope, TransactionsService, CreditCardDataFactory) {
    var vm = this;
    vm.transactions = [];
    vm.allTransactions = [];
    vm.cards = [];
    vm.selectedCardId = null;
    vm.loading = true;
    vm.loadTransactions = function() {
      TransactionsService.getAllTransactionsWithCards().then(function(transactions) {
        vm.allTransactions = transactions;
        vm.transactions = transactions;
        vm.loading = false;
      }).catch(function(error) {
        console.error('Error loading transactions:', error);
        vm.loading = false;
      });
      CreditCardDataFactory.getAllCards().then(function(cards) {
        vm.cards = cards;
      });
    };
    vm.filterTransactions = function() {
      vm.transactions = TransactionsService.filterByCard(vm.allTransactions, vm.selectedCardId);
    };
    vm.loadTransactions();
  }]);
})();