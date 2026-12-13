(function() {
  'use strict';
  angular.module('app.analytics')
    .controller('AnalyticsDashboardController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.error = null;
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending()
          .then(function(categoryData) {
            vm.categoryData = categoryData;
            return AnalyticsService.getMonthlyTrends();
          })
          .then(function(trendData) {
            vm.trendData = trendData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data';
            vm.loading = false;
          });
      }
      loadAnalytics();
    }]);
})();