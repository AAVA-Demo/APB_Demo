(function() {
  'use strict';
  angular.module('creditCardApp').controller('analyticsController', ['$scope', 'transactionAnalyticsService', function($scope, transactionAnalyticsService) {
    const vm = this;
    vm.loading = true;
    vm.error = null;
    vm.monthlyTrends = [];
    vm.categorySpend = [];
    vm.monthlyTrendsChartData = null;
    vm.categorySpendChartData = null;
    const loadAnalytics = function() {
      vm.loading = true;
      vm.error = null;
      transactionAnalyticsService.fetchMonthlyTrends('user123').then(trends => {
        vm.monthlyTrends = trends;
        vm.monthlyTrendsChartData = {
          labels: trends.map(t => t.month),
          values: trends.map(t => t.totalSpend)
        };
        return transactionAnalyticsService.fetchTransactionAnalytics('user123');
      }).then(analytics => {
        vm.categorySpend = analytics.categorySpend;
        vm.categorySpendChartData = {
          labels: analytics.categorySpend.map(c => c.categoryName),
          values: analytics.categorySpend.map(c => c.totalAmount),
          colors: analytics.categorySpend.map(c => c.color)
        };
        vm.loading = false;
      }).catch(error => {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
      });
    };
    loadAnalytics();
  }]);
})();