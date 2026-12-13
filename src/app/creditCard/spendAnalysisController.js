(function() {
  'use strict';
  angular.module('creditCardModule')
    .controller('SpendAnalysisController', ['cardManagementService', 'transactionDataFactory', '$location', '$filter', function(cardManagementService, transactionDataFactory, $location, $filter) {
      var vm = this;
      vm.card = null;
      vm.transactions = [];
      vm.categorySpending = {};
      vm.loading = true;
      vm.error = null;
      var cardId = $location.search().cardId;
      if (!cardId) {
        vm.error = 'No card selected';
        vm.loading = false;
        return;
      }
      cardManagementService.getUserCards().then(function(cards) {
        vm.card = cards.find(function(c) { return c.cardId === cardId; });
        if (!vm.card) {
          vm.error = 'Card not found';
          vm.loading = false;
          return;
        }
        return transactionDataFactory.fetchTransactions(vm.card.userId, {});
      }).then(function(transactions) {
        vm.transactions = transactions.filter(function(tx) { return tx.cardId === cardId; });
        vm.categorySpending = {};
        vm.transactions.forEach(function(tx) {
          if (!vm.categorySpending[tx.category]) {
            vm.categorySpending[tx.category] = { total: 0, count: 0 };
          }
          vm.categorySpending[tx.category].total += tx.amount;
          vm.categorySpending[tx.category].count++;
        });
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load spending analysis';
        vm.loading = false;
      });
      vm.getCategoryKeys = function() {
        return Object.keys(vm.categorySpending);
      };
    }]);
})();