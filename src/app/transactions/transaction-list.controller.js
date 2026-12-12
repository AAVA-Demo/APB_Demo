(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('TransactionListController', ['$scope', '$location', 'TransactionService', 'CreditCardService', function($scope, $location, TransactionService, CreditCardService) {
      var vm = this;
      vm.transactions = [];
      vm.pagination = {};
      vm.filters = {cardId: '', category: '', searchTerm: ''};
      vm.loading = true;
      vm.error = null;
      function loadTransactions(page, size) {
        vm.loading = true;
        TransactionService.getTransactions(page || 1, size || 20, vm.filters).then(function(response) {
          vm.transactions = response.transactions;
          vm.pagination = response.pagination;
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load transactions';
          vm.loading = false;
          $scope.$apply();
        });
      }
      vm.applyFilters = function() {
        loadTransactions(1, 20);
      };
      vm.clearFilters = function() {
        vm.filters = {cardId: '', category: '', searchTerm: ''};
        loadTransactions(1, 20);
      };
      vm.goToPage = function(page) {
        loadTransactions(page, vm.pagination.pageSize);
      };
      vm.viewDetails = function(transaction) {
        $location.path('/transactions/' + transaction.transactionId);
      };
      loadTransactions(1, 20);
    }]);
})();