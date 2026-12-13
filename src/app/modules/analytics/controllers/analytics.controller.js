(function() {
  'use strict';
  angular.module('analyticsModule')
    .controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      var vm = this;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        startDate: new Date(new Date().setMonth(new Date().getMonth() - 11)),
        endDate: new Date()
      };
      vm.selectedCategory = '';
      vm.aggregatedData = {};
      vm.monthlyTrendChart = {};
      vm.categoryBreakdownChart = {};
      vm.applyFilter = function() {
        loadAnalytics();
      };
      function loadAnalytics() {
        vm.loading = true;
        vm.error = null;
        AnalyticsService.getSpendingAnalytics(vm.dateRange, vm.selectedCategory)
          .then(function(data) {
            vm.aggregatedData = data;
            vm.monthlyTrendChart = data.monthlyTrendChartConfig;
            vm.categoryBreakdownChart = data.categoryBreakdownChartConfig;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      }
      function init() {
        loadAnalytics();
      }
      init();
    }]);
})();