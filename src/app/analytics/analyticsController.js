(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'analyticsService', 'authService', function($scope, analyticsService, authService) {
    const vm = this;
    vm.analytics = {};
    vm.loading = true;
    vm.error = null;
    vm.categoryChartData = null;
    vm.trendChartData = null;
    function loadAnalytics() {
      authService.validateSession().then(function(session) {
        const dateRange = { from: new Date(Date.now() - 180 * 24 * 60 * 60 * 1000), to: new Date() };
        return analyticsService.getSpendingAnalytics(dateRange);
      }).then(function(analytics) {
        vm.analytics = analytics;
        prepareCategoryChartData(analytics.categorySpending);
        prepareTrendChartData(analytics.monthlyTrends);
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    function prepareCategoryChartData(categorySpending) {
      const labels = [];
      const data = [];
      for (const category in categorySpending) {
        labels.push(category);
        data.push(categorySpending[category]);
      }
      vm.categoryChartData = {
        labels: labels,
        datasets: [{
          label: 'Spending by Category',
          data: data,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
        }]
      };
    }
    function prepareTrendChartData(monthlyTrends) {
      const labels = monthlyTrends.map(function(trend) { return trend.month; });
      const data = monthlyTrends.map(function(trend) { return trend.spend; });
      vm.trendChartData = {
        labels: labels,
        datasets: [{
          label: 'Monthly Spending Trend',
          data: data,
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          fill: true
        }]
      };
    }
    loadAnalytics();
  }]);
})();