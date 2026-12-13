(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionController', ['$scope', '$filter', 'TransactionService', function($scope, $filter, TransactionService) {
      var vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.pagination = {
        currentPage: 1,
        pageSize: 50,
        totalRecords: 0,
        totalPages: 0
      };
      vm.filters = {
        cardId: null,
        startDate: null,
        endDate: null,
        category: null,
        searchTerm: ''
      };
      vm.loading = false;
      vm.error = null;

      function loadTransactions() {
        vm.loading = true;
        vm.error = null;
        TransactionService.getTransactions(
          vm.filters.cardId,
          vm.filters,
          vm.pagination.currentPage,
          vm.pagination.pageSize
        )
          .then(function(response) {
            vm.transactions = response.transactions;
            vm.pagination.totalRecords = response.totalCount;
            vm.pagination.totalPages = Math.ceil(response.totalCount / vm.pagination.pageSize);
            applyFilters();
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load transactions';
            vm.loading = false;
            console.error('Transaction load error:', error);
          });
      }

      function applyFilters() {
        vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, vm.filters);
      }

      vm.pageChanged = function(newPage) {
        vm.pagination.currentPage = newPage;
        loadTransactions();
      };

      vm.applyFilter = function() {
        vm.pagination.currentPage = 1;
        loadTransactions();
      };

      vm.clearFilters = function() {
        vm.filters = {
          cardId: null,
          startDate: null,
          endDate: null,
          category: null,
          searchTerm: ''
        };
        vm.pagination.currentPage = 1;
        loadTransactions();
      };

      $scope.$watch('vm.filters.searchTerm', function(newVal, oldVal) {
        if (newVal !== oldVal) {
          applyFilters();
        }
      });

      loadTransactions();
    }]);
})();