(function() {
  'use strict';
  angular.module('creditCard.transactions')
    .controller('TransactionController', ['$scope', '$filter', '$timeout', 'TransactionService', function($scope, $filter, $timeout, TransactionService) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.loading = true;
      vm.error = null;
      vm.searchQuery = '';
      vm.filterCriteria = {
        dateFrom: null,
        dateTo: null,
        minAmount: null,
        maxAmount: null,
        category: '',
        merchantName: ''
      };
      vm.selectedTransaction = null;
      let debounceTimeout = null;
      vm.init = function() {
        TransactionService.getAllTransactions({ cardId: 'all' })
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.filteredTransactions = transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load transactions. Please try again.';
            vm.loading = false;
            console.error('Error loading transactions:', error);
          });
      };
      vm.applyFilter = function() {
        if (debounceTimeout) {
          $timeout.cancel(debounceTimeout);
        }
        debounceTimeout = $timeout(function() {
          const criteria = angular.copy(vm.filterCriteria);
          if (vm.searchQuery) {
            criteria.merchantName = vm.searchQuery;
          }
          vm.filteredTransactions = $filter('transactionFilter')(vm.transactions, criteria);
        }, 300);
      };
      vm.clearFilters = function() {
        vm.searchQuery = '';
        vm.filterCriteria = {
          dateFrom: null,
          dateTo: null,
          minAmount: null,
          maxAmount: null,
          category: '',
          merchantName: ''
        };
        vm.filteredTransactions = vm.transactions;
      };
      vm.viewDetails = function(transaction) {
        vm.selectedTransaction = transaction;
      };
      vm.closeDetails = function() {
        vm.selectedTransaction = null;
      };
      $scope.$watch('vm.searchQuery', function(newVal, oldVal) {
        if (newVal !== oldVal) {
          vm.applyFilter();
        }
      });
      vm.init();
    }]);
})();