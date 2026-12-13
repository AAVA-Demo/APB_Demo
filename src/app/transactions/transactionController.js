(function() {
  'use strict';
  angular.module('transactionModule')
    .controller('TransactionController', ['$scope', '$routeParams', '$timeout', 'TransactionService', 'SearchFilterService', 'AuthService', function($scope, $routeParams, $timeout, TransactionService, SearchFilterService, AuthService) {
      const vm = this;
      vm.transactions = [];
      vm.filteredTransactions = [];
      vm.selectedTransaction = null;
      vm.loading = true;
      vm.error = null;
      vm.filter = {
        cardId: '',
        startDate: '',
        endDate: '',
        minAmount: null,
        maxAmount: null,
        category: '',
        searchTerm: ''
      };
      vm.currentPage = 1;
      vm.pageSize = 50;
      function init() {
        AuthService.authenticate().then(function(auth) {
          if ($routeParams.transactionId) {
            loadTransactionDetail($routeParams.transactionId);
          } else {
            loadTransactions(auth.userId);
          }
        }).catch(function(err) {
          vm.error = 'Authentication failed';
          vm.loading = false;
        });
      }
      function loadTransactions(userId) {
        TransactionService.getTransactions(userId, vm.currentPage, vm.pageSize).then(function(data) {
          vm.transactions = data;
          vm.filteredTransactions = data;
          $scope.transactions = data;
          $scope.filteredTransactions = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
        });
      }
      function loadTransactionDetail(transactionId) {
        TransactionService.getTransactionById(transactionId).then(function(txn) {
          vm.selectedTransaction = txn;
          $scope.selectedTransaction = txn;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Transaction not found';
          vm.loading = false;
        });
      }
      let filterTimeout;
      vm.onFilterChange = function() {
        if (filterTimeout) $timeout.cancel(filterTimeout);
        filterTimeout = $timeout(function() {
          vm.filteredTransactions = SearchFilterService.applyFilter(vm.transactions, vm.filter);
          $scope.filteredTransactions = vm.filteredTransactions;
        }, 300);
      };
      vm.viewDetail = function(transactionId) {
        window.location.href = '#/transaction-detail/' + transactionId;
      };
      init();
    }]);
})();