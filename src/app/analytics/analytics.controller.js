(function() {
  'use strict';
  angular.module('analytics.module')
    .controller('AnalyticsController', ['AnalyticsEngineService', '$scope', function(AnalyticsEngineService, $scope) {
      var vm = this;
      vm.analytics = null;
      vm.loading = true;
      vm.error = null;
      vm.timeFilter = '12months';
      vm.timeFilters = [
        { value: '1month', label: 'Last 30 Days' },
        { value: '3months', label: 'Last 3 Months' },
        { value: '6months', label: 'Last 6 Months' },
        { value: '12months', label: 'Last 12 Months' }
      ];
      vm.loadAnalytics = function() {
        vm.loading = true;
        vm.error = null;
        AnalyticsEngineService.getSpendingAnalytics(vm.timeFilter).then(function(analytics) {
          vm.analytics = analytics;
          vm.loading = false;
        }).catch(function(error) {
          vm.error = 'Failed to load analytics';
          vm.loading = false;
        });
      };
      vm.applyFilter = function() {
        vm.loadAnalytics();
      };
      vm.loadAnalytics();
    }]);
})();