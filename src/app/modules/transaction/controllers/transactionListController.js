(function() {
  'use strict';
  angular.module('transactionModule').controller('TransactionListController', ['$scope', '$filter', '$location', 'TransactionManagementService', function($scope, $filter, $location, TransactionManagementService) {
    var vm = this;
    vm.transactions = [];
    vm.pagination = {
      currentPage: 1,
      pageSize: 20,
      totalRecords: 0,
      totalPages: 0
    };
    vm.filterCriteria = {
      cardIds: [],
      startDate: null,
      endDate: null,
      minAmount: null,
      maxAmount: null,
      categories: [],
      merchant: '',
      transactionType: ''
    };
    vm.loading = true;
    vm.error = null;
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function loadTransactions() {
      vm.loading = true;
      TransactionManagementService.getTransactions(vm.filterCriteria, vm.pagination).then(function(result) {
        vm.transactions = result.transactions;
        vm.pagination = result.pagination;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load transactions';
        vm.loading = false;
        console.error('Transaction list error:', error);
      });
    }
    vm.applyFilter = function() {
      vm.pagination.currentPage = 1;
      loadTransactions();
    };
    vm.clearFilter = function() {
      vm.filterCriteria = {
        cardIds: [],
        startDate: null,
        endDate: null,
        minAmount: null,
        maxAmount: null,
        categories: [],
        merchant: '',
        transactionType: ''
      };
      loadTransactions();
    };
    vm.viewDetail = function(transactionId) {
      $location.path('/transactions/' + transactionId);
    };
    vm.changePage = function(page) {
      vm.pagination.currentPage = page;
      loadTransactions();
    };
    loadTransactions();
  }]);
})();