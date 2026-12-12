(function() {
  'use strict';
  angular.module('app.analytics').controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', function(AnalyticsService, $scope, $filter) {
    var vm = this;
    vm.analytics = {};
    vm.loading = true;
    vm.error = null;
    function init() {
      AnalyticsService.getSpendingAnalytics().then(function(analytics) {
        vm.analytics = analytics;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load analytics';
        vm.loading = false;
      });
    }
    init();
  }]);
})();