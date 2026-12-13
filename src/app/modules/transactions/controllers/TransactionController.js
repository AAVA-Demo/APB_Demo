(function() {
  'use strict';
  angular.module('transactions.module').controller('TransactionController', ['$scope', 'TransactionDataService', 'SearchFilterService', function($scope, TransactionDataService, SearchFilterService) {
    var vm = this;
    vm.transactions = [];
    vm.filteredTransactions = [];
    vm.loading = true;
    vm.error = null;
    vm.pageNumber = 1;
    vm.pageSize = 20;
    vm.totalCount = 0;
    vm.hasMore = false;
    vm.filterCriteria = {
      cardId: null,
      startDate: null,
      endDate: null,
      searchTerm: '',
      transactionType: null,
      status: null
    };
    var userId = 'user123';
    function loadTransactions() {
      vm.loading = true;
      TransactionDataService.fetchTransactions(userId, vm.pageNumber, vm.pageSize, vm.filterCriteria)
        .then(function(response) {
          vm.transactions = response.transactions || [];
          vm.filteredTransactions = vm.transactions;
          vm.totalCount = response.totalCount || 0;
          vm.hasMore = response.hasMore || false;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
    }
    vm.applyFilter = function() {
      vm.pageNumber = 1;
      loadTransactions();
    };
    vm.nextPage = function() {
      if (vm.hasMore) {
        vm.pageNumber++;
        loadTransactions();
      }
    };
    vm.prevPage = function() {
      if (vm.pageNumber > 1) {
        vm.pageNumber--;
        loadTransactions();
      }
    };
    loadTransactions();
  }]);
})();