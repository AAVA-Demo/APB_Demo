angular.module('transactionModule').controller('CardTransactionController', ['$scope', '$routeParams', 'TransactionService', 'CardService', 'PaginationService', function($scope, $routeParams, TransactionService, CardService, PaginationService) {
  var vm = this;
  vm.cardId = $routeParams.cardId;
  vm.card = null;
  vm.transactions = [];
  vm.loading = true;
  vm.error = null;
  vm.pagination = PaginationService.createPaginationState(1, 10, 0);
  vm.selectedTransaction = null;
  function loadCardData() {
    CardService.getCardById(vm.cardId).then(function(card) {
      vm.card = card;
    }).catch(function(error) {
      vm.error = 'Failed to load card information.';
    });
  }
  function loadTransactions() {
    vm.loading = true;
    var params = {
      page: vm.pagination.currentPage,
      pageSize: vm.pagination.pageSize
    };
    TransactionService.getTransactionsByCard(vm.cardId, params).then(function(response) {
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
  loadCardData();
  loadTransactions();
}]);