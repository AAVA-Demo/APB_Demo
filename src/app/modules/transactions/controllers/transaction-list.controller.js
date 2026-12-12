(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionListController', ['$scope', '$location', 'TransactionService', 'TransactionFilterFactory', function($scope, $location, TransactionService, TransactionFilterFactory) {
      var vm = this;
      vm.transactions = [];
      vm.pagination = {
        currentPage: 1,
        pageSize: 20,
        totalRecords: 0,
        totalPages: 0
      };
      vm.loading = true;
      vm.error = null;
      vm.filters = {
        category: 'all',
        cardId: 'all'
      };
      function loadTransactions() {
        vm.loading = true;
        vm.error = null;
        TransactionService.getTransactions(vm.pagination.currentPage, vm.pagination.pageSize)
          .then(function(data) {
            vm.transactions = data.transactions || [];
            vm.pagination.totalRecords = data.totalRecords || 0;
            vm.pagination.totalPages = Math.ceil(vm.pagination.totalRecords / vm.pagination.pageSize);
            vm.loading = false;
          }, function(error) {
            vm.error = 'Failed to load transactions. Please try again.';
            vm.loading = false;
          });
      }
      vm.goToPage = function(page) {
        if (page >= 1 && page <= vm.pagination.totalPages) {
          vm.pagination.currentPage = page;
          loadTransactions();
        }
      };
      vm.viewDetail = function(transactionId) {
        $location.path('/transactions/' + transactionId);
      };
      vm.applyFilters = function() {
        loadTransactions();
      };
      loadTransactions();
    }]);
})();