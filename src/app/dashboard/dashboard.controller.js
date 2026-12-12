(function() {
  'use strict';
  angular.module('creditCardApp.dashboard')
    .controller('DashboardController', ['$scope', '$interval', 'KpiAggregationService', function($scope, $interval, KpiAggregationService) {
      const vm = this;
      vm.kpis = null;
      vm.loading = true;
      vm.error = null;
      const loadKpis = function() {
        vm.loading = true;
        KpiAggregationService.getKpis()
          .then(function(kpis) {
            vm.kpis = kpis;
            vm.loading = false;
            vm.error = null;
          })
          .catch(function(error) {
            vm.error = 'Failed to load KPI data. Please try again.';
            vm.loading = false;
          });
      };
      loadKpis();
      const refreshInterval = $interval(loadKpis, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();