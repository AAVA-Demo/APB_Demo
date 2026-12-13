(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('TransactionListController', ['$scope', 'TransactionDataService', function($scope, TransactionDataService) {
      const vm = this;
      vm.transactions = [];
      vm.isLoading = false;
      vm.currentPage = 1;
      vm.pageSize = 20;
      vm.sortBy = 'transactionDate';
      vm.sortReverse = true;
      vm.loadTransactions = function() {
        vm.isLoading = true;
        TransactionDataService.getTransactions()
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.isLoading = false;
          })
          .catch(function(error) {
            vm.isLoading = false;
          });
      };
      vm.sortTransactions = function(field) {
        if (vm.sortBy === field) {
          vm.sortReverse = !vm.sortReverse;
        } else {
          vm.sortBy = field;
          vm.sortReverse = false;
        }
      };
      vm.loadTransactions();
    }]);
})();