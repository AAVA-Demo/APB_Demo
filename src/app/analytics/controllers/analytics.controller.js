(function() {
  'use strict';
  angular.module('creditCard.analytics')
    .controller('AnalyticsController', ['AnalyticsService', '$scope', '$filter', '$timeout', AnalyticsController]);

  function AnalyticsController(AnalyticsService, $scope, $filter, $timeout) {
    var vm = this;
    vm.analyticsData = null;
    vm.loading = true;
    vm.error = null;
    vm.dateRange = {
      start: $filter('date')(new Date(new Date().setMonth(new Date().getMonth() - 12)), 'yyyy-MM-dd'),
      end: $filter('date')(new Date(), 'yyyy-MM-dd')
    };
    var userId = 'user123';
    var debounceTimeout;

    vm.init = function() {
      vm.loadAnalytics();
    };

    vm.loadAnalytics = function() {
      vm.loading = true;
      AnalyticsService.getSpendingAnalytics(userId, vm.dateRange)
        .then(function(data) {
          vm.analyticsData = data;
          vm.loading = false;
          vm.error = null;
        })
        .catch(function(error) {
          vm.error = 'Failed to load analytics data.';
          vm.loading = false;
        });
    };

    vm.updateDateRange = function() {
      if (debounceTimeout) {
        $timeout.cancel(debounceTimeout);
      }
      debounceTimeout = $timeout(function() {
        vm.loadAnalytics();
      }, 500);
    };

    vm.init();
  }
})();