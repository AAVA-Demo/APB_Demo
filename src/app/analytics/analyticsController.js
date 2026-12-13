(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', 'AnalyticsService', function($scope, AnalyticsService) {
    var vm = this;
    vm.categoryData = null;
    vm.trendData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      months: 12
    };
    function loadAnalytics() {
      vm.loading = true;
      vm.error = null;
      var endDate = new Date();
      var startDate = new Date();
      startDate.setMonth(startDate.getMonth() - vm.dateRange.months);
      AnalyticsService.getSpendingInsights(startDate, endDate).then(function(insights) {
        vm.categoryData = insights.categoryData;
        vm.trendData = insights.trendData;
        vm.loading = false;
      }).catch(function(err) {
        vm.error = 'Failed to load analytics data. Please try again.';
        vm.loading = false;
        console.error('Analytics load error:', err);
      });
    }
    loadAnalytics();
    vm.updateDateRange = function() {
      loadAnalytics();
    };
    vm.retry = function() {
      loadAnalytics();
    };
  }]);
})();