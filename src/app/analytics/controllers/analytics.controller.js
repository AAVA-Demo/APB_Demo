(function() {
  'use strict';
  angular.module('creditCardApp.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', function(AnalyticsService, $scope) {
      const vm = this;
      vm.analyticsData = null;
      vm.loading = true;
      vm.error = null;
      vm.dateRange = {
        months: 12
      };
      vm.init = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        const endDate = new Date();
        const startDate = new Date();
        startDate.setMonth(startDate.getMonth() - vm.dateRange.months);
        AnalyticsService.getSpendingAnalytics({ start: startDate, end: endDate })
          .then(function(data) {
            vm.analyticsData = data;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load analytics data. Please try again.';
            vm.loading = false;
          });
      };
      vm.refresh = function() {
        vm.loadAnalytics();
      };
      vm.init();
    }]);
})();