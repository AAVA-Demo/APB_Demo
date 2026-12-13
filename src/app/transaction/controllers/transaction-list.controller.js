(function() {
  'use strict';
  angular.module('transactionModule').controller('TransactionListController', ['$scope', '$location', 'TransactionService', 'TransactionFilterService', function($scope, $location, TransactionService, TransactionFilterService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.transactions = [];
    vm.filteredTransactions = [];
    vm.filterCriteria = { cardIds: [], dateFrom: null, dateTo: null, amountMin: null, amountMax: null, merchantName: '' };
    vm.init = function() {
      TransactionService.getTransactions().then(function(data) {
        vm.transactions = data;
        vm.filteredTransactions = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load transactions. Please try again later.';
        vm.loading = false;
      });
    };
    vm.applyFilter = function() {
      vm.filteredTransactions = TransactionFilterService.applyFilters(vm.transactions, vm.filterCriteria);
    };
    vm.clearFilter = function() {
      vm.filterCriteria = { cardIds: [], dateFrom: null, dateTo: null, amountMin: null, amountMax: null, merchantName: '' };
      vm.filteredTransactions = vm.transactions;
    };
    vm.viewDetail = function(txnId) {
      $location.path('/transactions/' + txnId);
    };
    vm.init();
  }]);
})();