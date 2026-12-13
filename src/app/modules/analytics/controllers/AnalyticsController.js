(function() {
  'use strict';
  angular.module('analytics.module').controller('AnalyticsController', ['$scope', 'DataAggregationService', function($scope, DataAggregationService) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      startDate: new Date(new Date().setMonth(new Date().getMonth() - 6)),
      endDate: new Date()
    };
    var userId = 'user123';
    function loadAnalytics() {
      vm.loading = true;
      DataAggregationService.getSpendingAnalytics(userId, vm.dateRange)
        .then(function(analytics) {
          vm.analyticsData = analytics;
          vm.loading = false;
        }, function(error) {
          vm.error = 'Failed to load analytics data';
          vm.loading = false;
        });
    }
    vm.refreshAnalytics = function() {
      loadAnalytics();
    };
    loadAnalytics();
  }]);
})();