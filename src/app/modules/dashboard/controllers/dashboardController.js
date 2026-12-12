(function() {
  'use strict';
  angular.module('dashboardModule')
    .controller('dashboardController', ['$scope', '$interval', 'kpiService', function($scope, $interval, kpiService) {
      const vm = this;
      vm.kpiMetrics = {};
      vm.loading = true;
      vm.error = null;
      function loadKPIMetrics() {
        kpiService.getKPIMetrics().then(function(metrics) {
          vm.kpiMetrics = metrics;
          vm.loading = false;
          $scope.$apply();
        }).catch(function(error) {
          vm.error = 'Failed to load KPI metrics';
          vm.loading = false;
        });
      }
      loadKPIMetrics();
      const refreshInterval = $interval(loadKPIMetrics, 10000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();