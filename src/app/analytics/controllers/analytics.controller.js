(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['AnalyticsService', 'AuthService', '$scope', '$filter', function(AnalyticsService, AuthService, $scope, $filter) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.monthlyTrends = [];
    vm.categoryInsights = [];
    function init() {
      var userId = AuthService.getUserId();
      var dateRange = { start: new Date(2024, 0, 1), end: new Date(2024, 11, 31) };
      vm.loading = true;
      AnalyticsService.getSpendingInsights(userId, dateRange).then(function(data) {
        vm.analyticsData = data;
        vm.monthlyTrends = data.monthlyTrends;
        vm.categoryInsights = data.categoryInsights;
        vm.loading = false;
        $scope.$broadcast('analyticsDataLoaded', data);
      }, function(error) {
        vm.error = 'Failed to load analytics data';
        vm.loading = false;
      });
    }
    init();
  }]);
})();