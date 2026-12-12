(function() {
  'use strict';
  angular.module('creditCardApp.cardPortfolio')
    .controller('CardPortfolioController', ['$scope', 'CardManagementService', 'TransactionHistoryService', function($scope, CardManagementService, TransactionHistoryService) {
      const vm = this;
      vm.cards = [];
      vm.selectedCard = null;
      vm.cardTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.selectCard = function(card) {
        vm.selectedCard = card;
        vm.loadingTransactions = true;
        TransactionHistoryService.getCardTransactions(card.cardId)
          .then(function(transactions) {
            vm.cardTransactions = transactions;
            vm.loadingTransactions = false;
          })
          .catch(function() {
            vm.cardTransactions = [];
            vm.loadingTransactions = false;
          });
      };
      vm.backToList = function() {
        vm.selectedCard = null;
        vm.cardTransactions = [];
      };
      CardManagementService.getAllCards()
        .then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        })
        .catch(function(error) {
          vm.error = 'Failed to load credit cards. Please try again.';
          vm.loading = false;
        });
    }]);
})();