(function() {
  'use strict';
  angular.module('transactionsModule')
    .controller('transactionController', ['$scope', '$routeParams', '$location', 'transactionService', function($scope, $routeParams, $location, transactionService) {
      const vm = this;
      vm.transactions = [];
      vm.transactionDetail = null;
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 1;
      vm.pageSize = 20;
      vm.totalCount = 0;
      vm.filters = {
        cardId: '',
        startDate: '',
        endDate: '',
        minAmount: '',
        maxAmount: '',
        merchant: ''
      };
      vm.searchText = '';
      if ($routeParams.transactionId) {
        loadTransactionDetail($routeParams.transactionId);
      } else {
        loadTransactions();
      }
      function loadTransactions() {
        vm.loading = true;
        vm.error = null;
        const filters = {};
        if (vm.filters.cardId) filters.cardId = vm.filters.cardId;
        if (vm.filters.startDate) filters.startDate = vm.filters.startDate;
        if (vm.filters.endDate) filters.endDate = vm.filters.endDate;
        if (vm.filters.minAmount) filters.minAmount = vm.filters.minAmount;
        if (vm.filters.maxAmount) filters.maxAmount = vm.filters.maxAmount;
        if (vm.filters.merchant) filters.merchant = vm.filters.merchant;
        transactionService.getTransactions(vm.currentPage, vm.pageSize, filters).then(function(data) {
          vm.transactions = data.transactions || data;
          vm.totalCount = data.totalCount || vm.transactions.length;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transactions. Please try again.';
          vm.loading = false;
        });
      }
      function loadTransactionDetail(transactionId) {
        vm.loading = true;
        vm.error = null;
        transactionService.getTransactionDetail(transactionId).then(function(detail) {
          vm.transactionDetail = detail;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transaction details. Please try again.';
          vm.loading = false;
        });
      }
      vm.applyFilters = function() {
        vm.currentPage = 1;
        loadTransactions();
      };
      vm.clearFilters = function() {
        vm.filters = {
          cardId: '',
          startDate: '',
          endDate: '',
          minAmount: '',
          maxAmount: '',
          merchant: ''
        };
        vm.searchText = '';
        loadTransactions();
      };
      vm.viewDetail = function(transactionId) {
        $location.path('/transactions/' + transactionId);
      };
      vm.goBack = function() {
        $location.path('/transactions');
      };
      vm.nextPage = function() {
        if (vm.currentPage * vm.pageSize < vm.totalCount) {
          vm.currentPage++;
          loadTransactions();
        }
      };
      vm.prevPage = function() {
        if (vm.currentPage > 1) {
          vm.currentPage--;
          loadTransactions();
        }
      };
    }]);
})();