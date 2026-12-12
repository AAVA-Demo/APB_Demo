(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionListController', ['TransactionService', '$scope', '$filter', '$location', TransactionListController]);
  function TransactionListController(TransactionService, $scope, $filter, $location) {
    var vm = this;
    vm.transactions = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCardId = null;
    vm.dateRange = { from: null, to: null };
    vm.loadTransactions = loadTransactions;
    vm.viewDetail = viewDetail;
    activate();
    function activate() {
      loadTransactions();
    }
    function loadTransactions() {
      vm.loading = true;
      TransactionService.getTransactions(vm.selectedCardId, vm.dateRange).then(function(data) {
        vm.transactions = data.transactions || data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Unable to load transactions';
        vm.loading = false;
      });
    }
    function viewDetail(transactionId) {
      $location.path('/transactions/' + transactionId);
    }
  }
  TransactionListController.$inject = ['TransactionService', '$scope', '$filter', '$location'];
})();