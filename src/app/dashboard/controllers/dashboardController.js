(function() {
  'use strict';
  angular.module('dashboardModule').controller('dashboardController', ['kpiService', 'refreshFactory', '$scope', '$interval', function(kpiService, refreshFactory, $scope, $interval) {
    var vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      kpiService.getKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
        $scope.$apply();
      }, function(err) {
        vm.error = 'Failed to load KPI data';
        vm.loading = false;
        $scope.$apply();
      });
    }
    loadKPIs();
    var refreshInterval = $interval(function() {
      loadKPIs();
    }, 30000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();