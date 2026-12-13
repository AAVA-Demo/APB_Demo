(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionController', ['TransactionManagementService', '$scope', '$filter', function(TransactionManagementService, $scope, $filter) {
      var vm = this;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.searchCriteria = {
        merchantName: '',
        startDate: null,
        endDate: null
      };
      vm.pagination = {
        currentPage: 1,
        pageSize: 10,
        totalRecords: 0,
        totalPages: 0
      };
      vm.selectedTransaction = null;
      vm.showDetail = false;
      function loadTransactions() {
        vm.loading = true;
        TransactionManagementService.getTransactions('user-123', vm.searchCriteria, vm.pagination)
          .then(function(result) {
            vm.transactions = result.transactions;
            vm.pagination = result.pagination;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load transactions';
            vm.loading = false;
          });
      }
      vm.applyFilter = function() {
        vm.pagination.currentPage = 1;
        loadTransactions();
      };
      vm.onPageChange = function(page) {
        vm.pagination.currentPage = page;
        loadTransactions();
      };
      vm.viewDetail = function(transaction) {
        vm.selectedTransaction = transaction;
        vm.showDetail = true;
      };
      vm.closeDetail = function() {
        vm.showDetail = false;
        vm.selectedTransaction = null;
      };
      loadTransactions();
    }]);
})();