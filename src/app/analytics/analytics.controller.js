(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionService', 'CategoryService', function($scope, TransactionService, CategoryService) {
      var vm = this;
      vm.transactions = [];
      vm.categoryData = [];
      vm.filteredTransactions = [];
      vm.selectedCategory = null;
      vm.loading = true;
      vm.error = null;
      vm.selectCategory = function(category) {
        vm.selectedCategory = category;
        if (category) {
          vm.filteredTransactions = vm.transactions.filter(function(t) {
            return t.category === category;
          });
        } else {
          vm.filteredTransactions = vm.transactions;
        }
      };
      function loadAnalytics() {
        vm.loading = true;
        TransactionService.getTransactions()
          .then(function(transactions) {
            vm.transactions = transactions;
            vm.filteredTransactions = transactions;
            vm.categoryData = CategoryService.aggregateByCategory(transactions);
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      loadAnalytics();
    }]);
})();