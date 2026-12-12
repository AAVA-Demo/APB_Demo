(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
      const vm = this;
      vm.kpiSummary = {};
      vm.loading = true;
      vm.error = null;
      function loadKpis() {
        vm.loading = true;
        KpiAggregationService.getKpiSummary()
          .then(function(summary) {
            vm.kpiSummary = summary;
            vm.loading = false;
          })
          .catch(function(error) {
            vm.error = 'Failed to load dashboard data. Please try again.';
            vm.loading = false;
          });
      }
      loadKpis();
      const refreshInterval = $interval(function() {
        loadKpis();
      }, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();