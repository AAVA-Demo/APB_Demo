(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['$scope', 'TransactionDataFactory', 'AnalyticsService', function($scope, TransactionDataFactory, AnalyticsService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.categoryData = null;
      vm.monthlyData = null;
      vm.categoryChartData = null;
      vm.monthlyChartData = null;
      vm.filteredTransactions = [];
      vm.selectedCategory = null;
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        TransactionDataFactory.getTransactions(12)
          .then(function(transactions) {
            vm.categoryData = AnalyticsService.aggregateByCategory(transactions);
            vm.monthlyData = AnalyticsService.aggregateByMonth(transactions);
            vm.categoryChartData = AnalyticsService.formatForChart(vm.categoryData, 'category');
            vm.monthlyChartData = AnalyticsService.formatForChart(vm.monthlyData, 'monthly');
            vm.allTransactions = transactions;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      loadAnalytics();
      vm.onCategoryDrillDown = function(category, index) {
        vm.selectedCategory = category;
        vm.filteredTransactions = vm.allTransactions.filter(function(txn) {
          return txn.category === category;
        });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      };
      vm.refresh = function() {
        TransactionDataFactory.clearCache();
        loadAnalytics();
      };
    }]);
})();