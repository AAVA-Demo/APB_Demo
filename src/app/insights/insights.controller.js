(function() {
  'use strict';
  angular.module('transactionInsights').controller('InsightsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
    const vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    AnalyticsService.getSpendingAnalytics().then(function(data) {
      vm.analyticsData = data;
      vm.categoryChartData = {
        labels: data.categoryBreakdown.map(c => c.category),
        datasets: [{
          data: data.categoryBreakdown.map(c => c.totalAmount),
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
        }]
      };
      vm.trendChartData = {
        labels: data.monthlyTrends.map(t => t.month),
        datasets: [{
          label: 'Monthly Spend',
          data: data.monthlyTrends.map(t => t.totalSpend),
          borderColor: '#36A2EB',
          fill: false
        }]
      };
      vm.loading = false;
    });
  }]);
})();