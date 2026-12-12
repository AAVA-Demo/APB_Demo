(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionController', ['$scope', '$state', '$stateParams', 'TransactionService', 'CreditCardService', function($scope, $state, $stateParams, TransactionService, CreditCardService) {
      var vm = this;
      vm.transactions = [];
      vm.creditCards = [];
      vm.selectedTransaction = null;
      vm.filters = {
        cardId: 'all',
        dateFrom: null,
        dateTo: null,
        searchText: ''
      };
      vm.pagination = {
        currentPage: 1,
        pageSize: 20,
        totalItems: 0
      };
      vm.isLoading = true;
      vm.error = null;
      vm.init = function() {
        vm.isLoading = true;
        if ($stateParams.transactionId) {
          vm.loadTransactionDetail($stateParams.transactionId);
        } else {
          vm.loadTransactions();
          vm.loadCreditCards();
        }
      };
      vm.loadTransactions = function() {
        vm.isLoading = true;
        TransactionService.getMockTransactions(vm.filters, vm.pagination).then(function(data) {
          vm.transactions = data.transactions;
          vm.pagination.totalItems = data.totalItems;
          vm.isLoading = false;
        }, function(error) {
          vm.error = 'Failed to load transactions. Please try again.';
          vm.isLoading = false;
        });
      };
      vm.loadCreditCards = function() {
        CreditCardService.getMockCreditCards().then(function(cards) {
          vm.creditCards = cards;
        });
      };
      vm.loadTransactionDetail = function(transactionId) {
        TransactionService.getMockTransactionById(transactionId).then(function(transaction) {
          vm.selectedTransaction = transaction;
          vm.isLoading = false;
        }, function(error) {
          vm.error = 'Transaction not found.';
          vm.isLoading = false;
        });
      };
      vm.onFilterChange = function() {
        vm.pagination.currentPage = 1;
        vm.loadTransactions();
      };
      vm.viewTransactionDetail = function(transactionId) {
        $state.go('transactionDetail', { transactionId: transactionId });
      };
      vm.backToList = function() {
        $state.go('transactions');
      };
      vm.init();
      $scope.vm = vm;
    }]);
})();