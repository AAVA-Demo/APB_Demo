(function() {
  'use strict';
  angular.module('analyticsModule').controller('SpendingAnalyticsController', ['AnalyticsService', 'DateRangeService', '$scope', '$filter', function(AnalyticsService, DateRangeService, $scope, $filter) {
    var vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.init = function() {
      var dateRange = DateRangeService.getDefaultRange();
      vm.loadSpendingData('user123', dateRange);
    };
    vm.loadSpendingData = function(userId, dateRange) {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics(userId, dateRange).then(function(data) {
        vm.analyticsData = data;
        vm.loading = false;
      }, function(error) {
        vm.loading = false;
      });
    };
    vm.filterByCategory = function(category) {
      console.log('Filtering by category:', category);
    };
    vm.init();
  }]);
})();