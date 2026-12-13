(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', '$timeout', 'NotificationService', function(AnalyticsService, $scope, $filter, $timeout, NotificationService) {
    const vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.selectedCategory = null;
    vm.monthlyChartData = {};
    vm.categoryChartData = {};
    const endDate = new Date();
    const startDate = new Date();
    startDate.setMonth(startDate.getMonth() - 12);
    vm.dateRange = {start: startDate, end: endDate};
    vm.categories = ['Food & Dining', 'Fuel', 'Shopping', 'Travel', 'Entertainment', 'Utilities', 'Healthcare', 'Education', 'Miscellaneous'];
    function loadAnalytics() {
      AnalyticsService.getAnalyticsData(vm.dateRange, vm.selectedCategory).then(function(data) {
        vm.analyticsData = data;
        vm.monthlyChartData = {
          labels: data.monthlyTrends.map(function(t) { return t.month; }),
          datasets: [{
            label: 'Monthly Spend',
            data: data.monthlyTrends.map(function(t) { return t.totalSpend; }),
            borderColor: 'rgb(75, 192, 192)',
            backgroundColor: 'rgba(75, 192, 192, 0.2)',
            fill: true
          }]
        };
        vm.categoryChartData = {
          labels: data.categoryBreakdown.map(function(c) { return c.category; }),
          datasets: [{
            label: 'Category Spend',
            data: data.categoryBreakdown.map(function(c) { return c.totalSpend; }),
            backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40', '#FF6384', '#C9CBCF', '#4BC0C0']
          }]
        };
        vm.loading = false;
      }).catch(function(error) {
        NotificationService.showError('Failed to load analytics data');
        vm.loading = false;
      });
    }
    vm.filterByCategory = function(category) {
      vm.selectedCategory = category;
      vm.loading = true;
      $timeout(function() {
        loadAnalytics();
      }, 100);
    };
    vm.clearFilter = function() {
      vm.selectedCategory = null;
      vm.loading = true;
      $timeout(function() {
        loadAnalytics();
      }, 100);
    };
    loadAnalytics();
  }]);
})();