(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
      var vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      vm.chartLabels = [];
      vm.chartData = [];
      vm.chartColors = ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0'];
      vm.trendLabels = [];
      vm.trendData = [];
      vm.trendSeries = ['Total Spend'];
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending().then(function(categoryData) {
          vm.categoryData = categoryData;
          vm.chartLabels = categoryData.map(function(item) { return item.category; });
          vm.chartData = categoryData.map(function(item) { return item.totalAmount; });
          return AnalyticsService.getMonthlyTrends();
        }).then(function(trendData) {
          vm.trendData = trendData;
          vm.trendLabels = trendData.map(function(item) { return item.month; });
          vm.trendDataValues = [trendData.map(function(item) { return item.totalSpend; })];
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
      }
      loadAnalytics();
    }]);
})();