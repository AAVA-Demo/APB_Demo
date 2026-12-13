(function() {
  'use strict';
  angular.module('spendingAnalyticsModule')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.selectedMonths = 12;
      vm.categoryChartData = null;
      vm.trendChartData = null;
      function loadAnalytics() {
        vm.loading = true;
        var endDate = new Date();
        var startDate = new Date();
        startDate.setMonth(startDate.getMonth() - vm.selectedMonths);
        var dateRange = {startDate: startDate, endDate: endDate};
        AnalyticsService.getSpendingAnalytics(dateRange).then(function(analytics) {
          vm.analytics = analytics;
          vm.categoryChartData = {
            labels: analytics.categoryWiseSpending.map(function(c) { return c.category; }),
            data: analytics.categoryWiseSpending.map(function(c) { return c.totalAmount; }),
            type: 'pie'
          };
          vm.trendChartData = {
            labels: analytics.monthlyTrends.map(function(m) { return m.month; }),
            data: analytics.monthlyTrends.map(function(m) { return m.totalSpend; }),
            type: 'line'
          };
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics';
          vm.loading = false;
        });
      }
      vm.updateDateRange = function() {
        loadAnalytics();
      };
      loadAnalytics();
    }]);
})();