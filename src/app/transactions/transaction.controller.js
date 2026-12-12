angular.module('transactionModule', [])
  .controller('TransactionController', ['$scope', 'TransactionService', 'TransactionFilterFactory', function($scope, TransactionService, TransactionFilterFactory) {
    const vm = this;
    vm.transactions = [];
    vm.selectedCardId = null;
    vm.pagination = {currentPage: 1, pageSize: 10, totalRecords: 0, totalPages: 0};
    vm.loading = true;
    vm.error = null;
    vm.filterByCard = function(cardId) {
      vm.selectedCardId = cardId;
      vm.pagination.currentPage = 1;
      loadTransactions();
    };
    vm.changePage = function(page) {
      vm.pagination.currentPage = page;
      loadTransactions();
    };
    function loadTransactions() {
      vm.loading = true;
      TransactionService.getMockTransactions(vm.selectedCardId, vm.pagination.currentPage, vm.pagination.pageSize)
        .then(data => {
          vm.transactions = data.transactions;
          vm.pagination.totalRecords = data.totalRecords;
          vm.pagination.totalPages = Math.ceil(data.totalRecords / vm.pagination.pageSize);
          vm.loading = false;
        })
        .catch(error => {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
    }
    loadTransactions();
  }]);