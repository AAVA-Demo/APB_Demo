angular.module('transactionModule').controller('TransactionListController', ['$scope', 'TransactionService', 'TransactionSearchService', 'PaginationService', function($scope, TransactionService, TransactionSearchService, PaginationService) {
  var vm = this;
  vm.transactions = [];
  vm.loading = true;
  vm.error = null;
  vm.filterParams = {
    cardId: null,
    startDate: null,
    endDate: null,
    minAmount: null,
    maxAmount: null,
    category: null
  };
  vm.pagination = PaginationService.createPaginationState(1, 10, 0);
  vm.selectedTransaction = null;
  function loadTransactions() {
    vm.loading = true;
    var params = angular.copy(vm.filterParams);
    params.page = vm.pagination.currentPage;
    params.pageSize = vm.pagination.pageSize;
    TransactionSearchService.search(params).then(function(response) {
      vm.transactions = response.data || response.transactions || response;
      vm.pagination.totalRecords = response.totalRecords || response.total || vm.transactions.length;
      vm.pagination.totalPages = Math.ceil(vm.pagination.totalRecords / vm.pagination.pageSize);
      vm.loading = false;
      vm.error = null;
    }).catch(function(error) {
      vm.error = 'Failed to load transactions. Please try again.';
      vm.loading = false;
    });
  }
  vm.applyFilter = function() {
    vm.pagination.currentPage = 1;
    loadTransactions();
  };
  vm.clearFilter = function() {
    vm.filterParams = {
      cardId: null,
      startDate: null,
      endDate: null,
      minAmount: null,
      maxAmount: null,
      category: null
    };
    vm.applyFilter();
  };
  vm.goToPage = function(page) {
    vm.pagination = PaginationService.goToPage(vm.pagination, page);
    loadTransactions();
  };
  vm.nextPage = function() {
    vm.pagination = PaginationService.nextPage(vm.pagination);
    loadTransactions();
  };
  vm.previousPage = function() {
    vm.pagination = PaginationService.previousPage(vm.pagination);
    loadTransactions();
  };
  vm.showTransactionDetail = function(transaction) {
    vm.selectedTransaction = transaction;
  };
  vm.closeTransactionDetail = function() {
    vm.selectedTransaction = null;
  };
  loadTransactions();
}]);