(function() {
  'use strict';
  angular.module('transactionAnalytics')
    .controller('TransactionListController', ['$scope', '$filter', 'TransactionService', function($scope, $filter, TransactionService) {
      var vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.sortField = 'date';
      vm.sortReverse = true;
      vm.searchText = '';
      
      function init() {
        TransactionService.getTransactions().then(function(transactions) {
          vm.transactions = transactions;
          vm.filteredTransactions = transactions;
        });
      }
      
      vm.sortBy = function(field) {
        if (vm.sortField === field) {
          vm.sortReverse = !vm.sortReverse;
        } else {
          vm.sortField = field;
          vm.sortReverse = false;
        }
        vm.applySort();
      };
      
      vm.applySort = function() {
        vm.filteredTransactions = $filter('orderBy')(vm.transactions, vm.sortField, vm.sortReverse);
      };
      
      vm.search = function() {
        vm.filteredTransactions = $filter('filter')(vm.transactions, vm.searchText);
      };
      
      init();
    }]);