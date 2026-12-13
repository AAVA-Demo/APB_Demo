(function() {
  'use strict';
  angular.module('app.transactions')
  .controller('TransactionsController', ['$scope', '$filter', 'transactionService', function($scope, $filter, transactionService) {
    const vm = this;
    vm.loading = true;
    vm.transactions = [];
    vm.pagination = { pageNumber: 1, pageSize: 50, totalCount: 0, hasMore: false };
    vm.filters = { cardIds: [], dateFrom: null, dateTo: null, minAmount: null, maxAmount: null, searchText: '', category: '' };
    vm.selectedTransaction = null;
    vm.loadTransactions = function() {
      vm.loading = true;
      transactionService.getTransactions(vm.pagination.pageNumber, vm.pagination.pageSize, vm.filters)
        .then(function(data) {
          vm.transactions = data.transactions;
          vm.pagination.totalCount = data.totalCount;
          vm.pagination.hasMore = data.hasMore;
          vm.loading = false;
          $scope.$apply();
        });
    };
    vm.applyFilter = function() {
      vm.pagination.pageNumber = 1;
      vm.loadTransactions();
    };
    vm.nextPage = function() {
      if (vm.pagination.hasMore) {
        vm.pagination.pageNumber++;
        vm.loadTransactions();
      }
    };
    vm.prevPage = function() {
      if (vm.pagination.pageNumber > 1) {
        vm.pagination.pageNumber--;
        vm.loadTransactions();
      }
    };
    vm.showTransactionDetail = function(transaction) {
      vm.selectedTransaction = transaction;
    };
    vm.closeDetail = function() {
      vm.selectedTransaction = null;
    };
    vm.loadTransactions();
  }]);
})();