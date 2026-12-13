(function() {
  'use strict';
  angular.module('creditCardApp').controller('AnalyticsController', ['SpendingAnalyticsService', '$scope', function(SpendingAnalyticsService, $scope) {
    const vm = this;
    vm.analyticsData = {};
    vm.loading = true;
    vm.error = null;
    SpendingAnalyticsService.getAnalytics().then(function(data) {
      vm.analyticsData = data;
      vm.loading = false;
    }).catch(function(error) {
      vm.error = 'Failed to load analytics data';
      vm.loading = false;
    });
  }]);
})();