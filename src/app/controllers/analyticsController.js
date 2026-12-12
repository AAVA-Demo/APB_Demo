(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['$scope', '$q', 'transactionService', 'analyticsEngineService', 'categoryService', function($scope, $q, transactionService, analyticsEngineService, categoryService) {
    var vm = this;
    vm.analyticsData = {
      categorySpending: {},
      monthlyTrends: []
    };
    vm.transactions = [];
    vm.categories = [];
    vm.loading = true;
    vm.error = null;
    vm.selectedCategory = null;
    vm.dateRange = {
      from: null,
      to: null
    };
    function loadAnalyticsData() {
      vm.loading = true;
      vm.error = null;
      $q.all([
        transactionService.fetchTransactions(vm.dateRange),
        categoryService.fetchCategories()
      ]).then(function(results) {
        vm.transactions = results[0];
        vm.categories = results[1];
        vm.analyticsData.categorySpending = analyticsEngineService.aggregateByCategory(vm.transactions);
        vm.analyticsData.monthlyTrends = analyticsEngineService.calculateMonthlyTrends(vm.transactions);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    }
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
    vm.applyDateFilter = function() {
      loadAnalyticsData();
    };
    loadAnalyticsData();
  }]);
})();