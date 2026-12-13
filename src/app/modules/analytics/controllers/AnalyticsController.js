(function() {
  'use strict';
  angular.module('spendingAnalytics')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsEngineService', 'CATEGORY_CONSTANTS', function($scope, $filter, AnalyticsEngineService, CATEGORY_CONSTANTS) {
      const vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.categories = CATEGORY_CONSTANTS;
      vm.selectedCategory = null;
      vm.dateRange = {start: null, end: null};
      const loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsEngineService.getSpendingInsights()
          .then(function(data) {
            vm.analytics = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
            console.error('Analytics load error:', error);
          });
      };
      loadAnalytics();
      vm.applyFilter = function() {
        if (!vm.analytics || !vm.analytics.rawTransactions) return;
        let filtered = vm.analytics.rawTransactions;
        if (vm.selectedCategory) {
          filtered = $filter('filter')(filtered, {category: vm.selectedCategory});
        }
        if (vm.dateRange.start) {
          filtered = $filter('filter')(filtered, function(txn) {
            return new Date(txn.transactionDate) >= new Date(vm.dateRange.start);
          });
        }
        if (vm.dateRange.end) {
          filtered = $filter('filter')(filtered, function(txn) {
            return new Date(txn.transactionDate) <= new Date(vm.dateRange.end);
          });
        }
        AnalyticsEngineService.processTransactions(filtered)
          .then(function(processed) {
            vm.analytics.categorySpending = processed.categorySpending;
            vm.analytics.monthlyTrends = processed.monthlyTrends;
          });
      };
      vm.clearFilter = function() {
        vm.selectedCategory = null;
        vm.dateRange = {start: null, end: null};
        loadAnalytics();
      };
    }]);
})();