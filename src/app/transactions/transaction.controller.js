(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionController', ['$scope', '$routeParams', 'TransactionService', 'TransactionRepositoryFactory', 'CreditCardService', function($scope, $routeParams, TransactionService, TransactionRepositoryFactory, CreditCardService) {
      const vm = this;
      vm.transactions = [];
      vm.selectedTransaction = null;
      vm.loading = true;
      vm.error = null;
      vm.cardId = $routeParams.cardId || null;
      vm.cards = [];
      vm.selectedCard = null;

      vm.init = function() {
        CreditCardService.getAllCards()
          .then(function(cards) {
            vm.cards = cards;
            if (vm.cardId) {
              vm.selectedCard = cards.find(c => c.cardId === vm.cardId);
            }
            return vm.loadTransactions(vm.cardId);
          })
          .catch(function(error) {
            vm.error = 'Failed to load data';
            vm.loading = false;
          });
      };

      vm.loadTransactions = function(cardId) {
        const cached = TransactionRepositoryFactory.checkCache(cardId || 'all');
        if (cached) {
          vm.transactions = cached;
          vm.loading = false;
          return;
        }

        const promise = cardId ? TransactionService.getTransactionsByCard(cardId) : TransactionService.getAllTransactions();
        promise.then(function(transactions) {
          vm.transactions = transactions;
          TransactionRepositoryFactory.cacheTransactions(cardId || 'all', transactions);
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
      };

      vm.showTransactionDetail = function(transaction) {
        vm.selectedTransaction = transaction;
      };

      vm.closeDetail = function() {
        vm.selectedTransaction = null;
      };

      vm.filterByCard = function(cardId) {
        vm.cardId = cardId;
        vm.selectedCard = vm.cards.find(c => c.cardId === cardId);
        vm.loading = true;
        vm.loadTransactions(cardId);
      };

      vm.init();
    }]);
})();