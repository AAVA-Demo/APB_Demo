(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsDashboardController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      const vm = this;
      vm.categoryData = [];
      vm.trendData = [];
      vm.loading = true;
      vm.dateRange = { from: null, to: null };
      init();
      function init() {
        const toDate = new Date();
        const fromDate = new Date();
        fromDate.setMonth(fromDate.getMonth() - 6);
        vm.dateRange.from = fromDate.toISOString().split('T')[0];
        vm.dateRange.to = toDate.toISOString().split('T')[0];
        loadAnalytics();
      }
      function loadAnalytics() {
        vm.loading = true;
        AnalyticsService.getCategorySpending(vm.dateRange)
          .then(function(categoryData) {
            vm.categoryData = categoryData;
            return AnalyticsService.getMonthlyTrends();
          })
          .then(function(trendData) {
            vm.trendData = trendData;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.loading = false;
          });
      }
    }]);
})();