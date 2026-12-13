(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['$scope', 'TransactionService', 'TransactionDataFactory', function($scope, TransactionService, TransactionDataFactory) {
    var vm = this;
    vm.categoryData = [];
    vm.transactions = [];
    vm.filteredTransactions = [];
    vm.selectedCategory = null;
    vm.loading = true;

    TransactionService.getTransactions().then(function(categoryData) {
      vm.categoryData = categoryData;
      vm.loading = false;
    });

    TransactionDataFactory.fetchTransactions().then(function(transactions) {
      vm.transactions = transactions;
      vm.filteredTransactions = transactions;
    });

    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      if (category) {
        vm.filteredTransactions = vm.transactions.filter(function(txn) {
          return txn.category === category;
        });
      } else {
        vm.filteredTransactions = vm.transactions;
      }
    };
  }]);
})();