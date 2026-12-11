(function() {
  'use strict';
  angular.module('transactionManagement')
    .controller('TransactionController', ['TransactionService', '$scope', '$routeParams', '$location', function(TransactionService, $scope, $routeParams, $location) {
      const vm = this;
      vm.transactions = [];
      vm.transactionDetail = null;
      vm.pagination = {};
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 1;
      vm.pageSize = 20;
      
      vm.init = function() {
        if ($routeParams.transactionId) {
          vm.loadTransactionDetail($routeParams.transactionId);
        } else {
          vm.loadTransactions();
        }
      };
      
      vm.loadTransactions = function() {
        vm.loading = true;
        TransactionService.getMockTransactions(vm.currentPage, vm.pageSize)
          .then(data => {
            vm.transactions = data.transactions;
            vm.pagination = data.pagination;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load transactions. Please try again.';
            vm.loading = false;
          });
      };
      
      vm.loadTransactionDetail = function(transactionId) {
        vm.loading = true;
        TransactionService.getMockTransactionDetail(transactionId)
          .then(data => {
            vm.transactionDetail = data;
            vm.loading = false;
          })
          .catch(error => {
            vm.error = 'Failed to load transaction details. Please try again.';
            vm.loading = false;
          });
      };
      
      vm.viewDetail = function(transactionId) {
        $location.path('/transactions/' + transactionId);
      };
      
      vm.goBack = function() {
        $location.path('/transactions');
      };
      
      vm.changePage = function(page) {
        if (page >= 1 && page <= vm.pagination.totalPages) {
          vm.currentPage = page;
          vm.loadTransactions();
        }
      };
      
      vm.formatCurrency = function(amount) {
        return '$' + (amount || 0).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
      };
      
      vm.init();
    }]);
})();