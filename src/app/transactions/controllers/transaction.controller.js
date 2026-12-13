(function() {
  'use strict';
  angular.module('creditCardApp.transactions')
    .controller('TransactionController', ['$scope', 'TransactionAggregator', 'AuthService', function($scope, TransactionAggregator, AuthService) {
      var vm = this;
      vm.transactions = [];
      vm.loading = true;
      vm.error = null;
      vm.currentPage = 1;
      vm.pageSize = 50;
      vm.totalPages = 1;
      vm.selectedTransaction = null;
      
      vm.loadTransactions = function(page) {
        vm.loading = true;
        vm.error = null;
        var userId = AuthService.getUserId();
        
        TransactionAggregator.getTransactions(userId, page, vm.pageSize).then(function(data) {
          vm.transactions = data.transactions;
          vm.currentPage = data.currentPage;
          vm.totalPages = data.totalPages;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load transactions. Please try again.';
          vm.loading = false;
          console.error('Transaction load error:', error);
        });
      };
      
      vm.showTransactionDetail = function(transaction) {
        vm.selectedTransaction = transaction;
      };
      
      vm.closeDetail = function() {
        vm.selectedTransaction = null;
      };
      
      vm.nextPage = function() {
        if (vm.currentPage < vm.totalPages) {
          vm.loadTransactions(vm.currentPage + 1);
        }
      };
      
      vm.prevPage = function() {
        if (vm.currentPage > 1) {
          vm.loadTransactions(vm.currentPage - 1);
        }
      };
      
      vm.loadTransactions(1);
    }]);
})();