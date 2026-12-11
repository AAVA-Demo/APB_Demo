(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('TransactionListController', ['$scope', 'TransactionDataService', function($scope, TransactionDataService) {
      var vm = this;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 0;
      vm.pageSize = 10;
      vm.totalTransactions = 0;
      vm.loadTransactions = function() {
        vm.loading = true;
        var offset = vm.currentPage * vm.pageSize;
        TransactionDataService.getTransactionHistory(vm.pageSize, offset).then(function(transactions) {
          vm.transactions = transactions;
          vm.loading = false;
          vm.error = null;
        }).catch(function(error) {
          vm.error = 'Failed to load transaction history';
          vm.loading = false;
        });
      };
      vm.nextPage = function() {
        vm.currentPage++;
        vm.loadTransactions();
      };
      vm.previousPage = function() {
        if (vm.currentPage > 0) {
          vm.currentPage--;
          vm.loadTransactions();
        }
      };
      vm.loadTransactions();
    }]);
})();