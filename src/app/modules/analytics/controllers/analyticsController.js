(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      const vm = this;
      vm.categoryData = [];
      vm.monthlyTrends = [];
      vm.loading = true;
      vm.error = null;
      vm.selectedCategory = null;
      vm.filteredTransactions = [];
      vm.dateRange = {
        from: new Date(new Date().setMonth(new Date().getMonth() - 6)).toISOString().split('T')[0],
        to: new Date().toISOString().split('T')[0]
      };

      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending(vm.dateRange)
          .then(function(data) {
            vm.categoryData = data.categoryData;
            vm.monthlyTrends = data.monthlyTrends;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(err) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }

      vm.onCategoryClick = function(category) {
        vm.selectedCategory = category;
        AnalyticsService.getTransactionsByCategory(category, vm.dateRange)
          .then(function(transactions) {
            vm.filteredTransactions = transactions;
          });
      };

      vm.clearCategoryFilter = function() {
        vm.selectedCategory = null;
        vm.filteredTransactions = [];
      };

      vm.refresh = function() {
        loadAnalytics();
      };

      loadAnalytics();
    }]);
})();