(function() {
  'use strict';
  angular.module('analyticsModule').controller('AnalyticsController', ['$scope', '$filter', 'AnalyticsService', function($scope, $filter, AnalyticsService) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)),
      endDate: new Date()
    };
    function loadAnalytics() {
      vm.loading = true;
      AnalyticsService.getAnalyticsData(vm.dateRange).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
        vm.error = null;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
        console.error('Analytics error:', error);
      });
    }
    vm.applyDateRange = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();