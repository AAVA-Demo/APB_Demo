(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .controller('TransactionController', ['$scope', '$routeParams', '$location', 'transactionService', 'searchFilterService',
      function($scope, $routeParams, $location, transactionService, searchFilterService) {
        var vm = this;
        vm.transactions = [];
        vm.filteredTransactions = [];
        vm.selectedTransaction = null;
        vm.loading = true;
        vm.error = null;
        vm.filterCriteria = {
          startDate: null,
          endDate: null,
          minAmount: null,
          maxAmount: null,
          cardIds: [],
          categories: [],
          searchText: ''
        };
        vm.currentPage = 1;
        vm.pageSize = 10;
        vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
        function init() {
          if ($routeParams.id) {
            loadTransactionDetail($routeParams.id);
          } else {
            loadTransactions();
          }
        }
        function loadTransactions() {
          vm.loading = true;
          transactionService.getTransactions()
            .then(function(transactions) {
              vm.transactions = transactions;
              vm.filteredTransactions = transactions;
              vm.loading = false;
              vm.error = null;
            })
            .catch(function(error) {
              vm.error = 'Failed to load transactions.';
              vm.loading = false;
            });
        }
        function loadTransactionDetail(transactionId) {
          vm.loading = true;
          transactionService.getTransactionById(transactionId)
            .then(function(transaction) {
              vm.selectedTransaction = transaction;
              vm.loading = false;
              vm.error = null;
            })
            .catch(function(error) {
              vm.error = 'Failed to load transaction details.';
              vm.loading = false;
            });
        }
        vm.applyFilter = function() {
          vm.filteredTransactions = searchFilterService.filterTransactions(vm.transactions, vm.filterCriteria);
          vm.currentPage = 1;
        };
        vm.clearFilter = function() {
          vm.filterCriteria = {
            startDate: null,
            endDate: null,
            minAmount: null,
            maxAmount: null,
            cardIds: [],
            categories: [],
            searchText: ''
          };
          vm.filteredTransactions = vm.transactions;
          vm.currentPage = 1;
        };
        vm.viewDetail = function(transaction) {
          $location.path('/transactions/' + transaction.transactionId);
        };
        vm.backToList = function() {
          $location.path('/transactions');
        };
        vm.getPaginatedTransactions = function() {
          var start = (vm.currentPage - 1) * vm.pageSize;
          var end = start + vm.pageSize;
          return vm.filteredTransactions.slice(start, end);
        };
        vm.getTotalPages = function() {
          return Math.ceil(vm.filteredTransactions.length / vm.pageSize);
        };
        vm.nextPage = function() {
          if (vm.currentPage < vm.getTotalPages()) {
            vm.currentPage++;
          }
        };
        vm.prevPage = function() {
          if (vm.currentPage > 1) {
            vm.currentPage--;
          }
        };
        $scope.$watchGroup([
          'vm.filterCriteria.startDate',
          'vm.filterCriteria.endDate',
          'vm.filterCriteria.searchText'
        ], function(newValues, oldValues) {
          if (newValues !== oldValues) {
            vm.applyFilter();
          }
        });
        init();
      }
    ]);
})();