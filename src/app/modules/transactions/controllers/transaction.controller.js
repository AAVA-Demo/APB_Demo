(function() {
  'use strict';
  angular.module('transactionManagement').controller('TransactionController', TransactionController);
  TransactionController.$inject = ['$scope', '$routeParams', 'TransactionService', 'AuthService'];
  function TransactionController($scope, $routeParams, TransactionService, AuthService) {
    var vm = this;
    vm.transactions = [];
    vm.transactionDetail = null;
    vm.loading = true;
    vm.error = null;
    vm.filters = {
      cardId: null,
      startDate: null,
      endDate: null
    };
    vm.pagination = {
      pageNumber: 1,
      pageSize: 20,
      totalCount: 0,
      hasMore: false
    };
    vm.showTransactionDetail = showTransactionDetail;
    vm.loadTransactions = loadTransactions;
    activate();
    function activate() {
      if ($routeParams.transactionId) {
        loadTransactionDetail($routeParams.transactionId);
      } else {
        loadTransactions();
      }
    }
    function loadTransactions() {
      vm.loading = true;
      AuthService.validateToken().then(function() {
        return TransactionService.getTransactions(vm.filters, vm.pagination.pageNumber, vm.pagination.pageSize);
      }).then(function(data) {
        vm.transactions = data.transactions;
        vm.pagination.totalCount = data.totalCount;
        vm.pagination.hasMore = data.hasMore;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load transactions. Please try again.';
        vm.loading = false;
      });
    }
    function showTransactionDetail(transactionId) {
      window.location.href = '#!/transactions/' + transactionId;
    }
    function loadTransactionDetail(transactionId) {
      vm.loading = true;
      TransactionService.getTransactionDetail(transactionId).then(function(data) {
        vm.transactionDetail = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load transaction details. Please try again.';
        vm.loading = false;
      });
    }
  }
})();