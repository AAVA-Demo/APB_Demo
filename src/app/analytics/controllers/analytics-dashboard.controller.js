(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsDashboardController', ['$scope', 'AnalyticsService', 'toastr', AnalyticsDashboardController]);
  function AnalyticsDashboardController($scope, AnalyticsService, toastr) {
    const vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.selectedCategory = null;
    vm.chartData = null;
    vm.init = function() {
      AnalyticsService.getSpendingAnalytics(12).then(function(data) {
        vm.analyticsData = data;
        vm.prepareChartData();
        vm.loading = false;
      }).catch(function(error) {
        toastr.error('Failed to load analytics data');
        vm.loading = false;
      });
    };
    vm.prepareChartData = function() {
      if (!vm.analyticsData) return;
      vm.chartData = {
        monthlyTrends: {
          labels: vm.analyticsData.monthlyTrends.map(function(t) { return t.month; }),
          data: vm.analyticsData.monthlyTrends.map(function(t) { return t.totalSpend; })
        },
        categorySpends: {
          labels: vm.analyticsData.categorySpends.map(function(c) { return c.category; }),
          data: vm.analyticsData.categorySpends.map(function(c) { return c.amount; })
        }
      };
    };
    vm.drillDown = function(category) {
      vm.selectedCategory = category;
      toastr.info('Filtering by category: ' + category);
    };
    vm.clearFilter = function() {
      vm.selectedCategory = null;
    };
    vm.init();
  }
})();