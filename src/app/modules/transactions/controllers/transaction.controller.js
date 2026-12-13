(function() {
  'use strict';
  angular.module('transactionManagement')
    .controller('TransactionController', ['$scope', '$routeParams', '$location', 'TransactionService', 'CreditCardService', function($scope, $routeParams, $location, TransactionService, CreditCardService) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.cards = [];
      vm.selectedTransaction = null;
      vm.loading = true;
      vm.error = null;
      vm.filter = {
        cardId: '',
        startDate: null,
        endDate: null,
        category: '',
        minAmount: null,
        maxAmount: null
      };
      vm.sortBy = 'transactionDate';
      vm.sortReverse = true;
      vm.currentPage = 1;
      vm.pageSize = 10;
      vm.init = function() {
        if ($routeParams.id) {
          vm.loadTransactionDetail($routeParams.id);
        } else {
          vm.loadTransactions();
        }
      };
      vm.loadTransactions = function() {
        TransactionService.getTransactions().then(function(transactions) {
          vm.transactions = transactions;
          vm.filteredTransactions = transactions;
          return CreditCardService.getAllCards();
        }).then(function(cards) {
          vm.cards = cards;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
      };
      vm.loadTransactionDetail = function(id) {
        TransactionService.getTransactionById(id).then(function(transaction) {
          vm.selectedTransaction = transaction;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transaction details';
          vm.loading = false;
        });
      };
      vm.applyFilter = function() {
        vm.filteredTransactions = vm.transactions.filter(function(t) {
          if (vm.filter.cardId && t.cardId !== vm.filter.cardId) return false;
          if (vm.filter.startDate && new Date(t.transactionDate) < new Date(vm.filter.startDate)) return false;
          if (vm.filter.endDate && new Date(t.transactionDate) > new Date(vm.filter.endDate)) return false;
          if (vm.filter.category && t.category !== vm.filter.category) return false;
          if (vm.filter.minAmount && t.amount < vm.filter.minAmount) return false;
          if (vm.filter.maxAmount && t.amount > vm.filter.maxAmount) return false;
          return true;
        });
      };
      vm.clearFilter = function() {
        vm.filter = {cardId: '', startDate: null, endDate: null, category: '', minAmount: null, maxAmount: null};
        vm.filteredTransactions = vm.transactions;
      };
      vm.viewDetail = function(transactionId) {
        $location.path('/transactions/' + transactionId);
      };
      vm.goBack = function() {
        $location.path('/transactions');
      };
      vm.init();
    }]);
})();