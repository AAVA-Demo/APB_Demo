(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionListController', ['TransactionService', '$scope', '$filter', function(TransactionService, $scope, $filter) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 1;
      vm.pageSize = 20;
      vm.totalCount = 0;
      vm.filters = {
        cardId: null,
        startDate: null,
        endDate: null,
        minAmount: null,
        maxAmount: null
      };
      vm.init = function() {
        vm.loadTransactions();
      };
      vm.loadTransactions = function() {
        vm.loading = true;
        TransactionService.getTransactions(vm.filters.cardId, vm.currentPage, vm.pageSize)
          .then(response => {
            vm.transactions = response.transactions || [];
            vm.totalCount = response.totalCount || vm.transactions.length;
            vm.applyFilters();
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load transactions';
            vm.loading = false;
          });
      };
      vm.applyFilters = function() {
        vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, vm.filters);
      };
      vm.clearFilters = function() {
        vm.filters = {
          cardId: null,
          startDate: null,
          endDate: null,
          minAmount: null,
          maxAmount: null
        };
        vm.applyFilters();
      };
      vm.init();
    }]);
})();