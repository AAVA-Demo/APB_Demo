(function() {
  'use strict';
  angular.module('analyticsModule').controller('TransactionListController', ['$scope', 'TransactionService', function($scope, TransactionService) {
    const vm = this;
    vm.transactions = [];
    vm.currentPage = 1;
    vm.pageSize = 20;
    vm.totalTransactions = 0;
    vm.loading = true;
    vm.loadPage = loadPage;
    function loadPage() {
      vm.loading = true;
      TransactionService.getTransactionHistory(vm.currentPage, vm.pageSize).then(result => {
        vm.transactions = result.transactions;
        vm.totalTransactions = result.total;
        vm.loading = false;
      });
    }
    loadPage();
  }]);
})();