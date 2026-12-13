(function() {
  'use strict';
  angular.module('transactionManagement.module').controller('TransactionManagementController', ['TransactionManagementService', '$scope', '$routeParams', '$location', function(TransactionManagementService, $scope, $routeParams, $location) {
    var vm = this;
    vm.transactions = [];
    vm.pagination = { currentPage: 1, pageSize: 50, totalPages: 1, totalCount: 0 };
    vm.filters = { cardIds: [], dateFrom: null, dateTo: null, searchTerm: '', category: '' };
    vm.loading = true;
    vm.selectedTransaction = null;
    function loadTransactions() {
      vm.loading = true;
      TransactionManagementService.getTransactions('user123', vm.pagination.currentPage, vm.pagination.pageSize, vm.filters).then(function(data) {
        vm.transactions = data.transactions;
        vm.pagination.totalPages = data.totalPages;
        vm.pagination.totalCount = data.totalCount;
        vm.loading = false;
      }).catch(function() {
        vm.loading = false;
      });
    }
    vm.applyFilters = function() {
      vm.pagination.currentPage = 1;
      loadTransactions();
    };
    vm.pageChanged = function() {
      loadTransactions();
    };
    vm.viewDetails = function(txnId) {
      $location.path('/transactions/' + txnId);
    };
    if ($routeParams.id) {
      vm.selectedTransaction = { transactionId: $routeParams.id };
    } else {
      loadTransactions();
    }
  }]);
})();