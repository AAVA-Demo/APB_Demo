(function() {
  'use strict';
  angular.module('app.transactions')
    .controller('TransactionListController', ['$scope', '$timeout', 'TransactionService', 'SearchFilterFactory', function($scope, $timeout, TransactionService, SearchFilterFactory) {
      var vm = this;
      var debounceTimer;
      vm.viewModel = {
        transactions: [],
        totalCount: 0,
        currentPage: 1,
        pageSize: 25,
        filters: {
          searchText: '',
          category: '',
          cardId: '',
          dateFrom: null,
          dateTo: null
        },
        isLoading: false
      };
      vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
      function loadTransactions() {
        vm.viewModel.isLoading = true;
        TransactionService.getTransactions(vm.viewModel.currentPage, vm.viewModel.pageSize, vm.viewModel.filters)
          .then(function(data) {
            vm.viewModel.transactions = data.transactions;
            vm.viewModel.totalCount = data.totalCount;
            vm.viewModel.isLoading = false;
          })
          .catch(function(error) {
            console.error('Failed to load transactions:', error);
            vm.viewModel.isLoading = false;
          });
      }
      vm.applyFilters = function() {
        if (debounceTimer) {
          $timeout.cancel(debounceTimer);
        }
        debounceTimer = $timeout(function() {
          vm.viewModel.currentPage = 1;
          loadTransactions();
        }, 300);
      };
      vm.changePage = function(page) {
        vm.viewModel.currentPage = page;
        loadTransactions();
      };
      vm.getTotalPages = function() {
        return Math.ceil(vm.viewModel.totalCount / vm.viewModel.pageSize);
      };
      loadTransactions();
    }]);
})();