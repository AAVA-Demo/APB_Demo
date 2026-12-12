(function() {
  'use strict';
  angular.module('ccAnalyticsModule').controller('AnalyticsController', ['$scope', 'AnalyticsDataService', function($scope, AnalyticsDataService) {
    var vm = this;
    vm.loading = true;
    vm.error = null;
    vm.analyticsData = null;
    vm.categoryChartData = null;
    vm.trendChartData = null;
    vm.init = function() {
      AnalyticsDataService.getSpendingAnalytics(12).then(function(data) {
        vm.analyticsData = data;
        vm.prepareCategoryChart(data.overallCategoryBreakdown);
        vm.prepareTrendChart(data.monthlyTrends);
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    };
    vm.prepareCategoryChart = function(categoryBreakdown) {
      var labels = [];
      var values = [];
      angular.forEach(categoryBreakdown, function(amount, category) {
        labels.push(category);
        values.push(amount);
      });
      vm.categoryChartData = {
        labels: labels,
        datasets: [{
          label: 'Spending by Category',
          data: values,
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
        }]
      };
    };
    vm.prepareTrendChart = function(monthlyTrends) {
      var labels = monthlyTrends.map(function(trend) { return trend.month; });
      var values = monthlyTrends.map(function(trend) { return trend.totalSpend; });
      vm.trendChartData = {
        labels: labels,
        datasets: [{
          label: 'Monthly Spending Trend',
          data: values,
          borderColor: '#36A2EB',
          backgroundColor: 'rgba(54, 162, 235, 0.2)',
          fill: true
        }]
      };
    };
    vm.init();
  }]);
})();