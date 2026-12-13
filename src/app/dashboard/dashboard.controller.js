(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['KPIAggregationService', '$scope', '$interval', function(KPIAggregationService, $scope, $interval) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    function loadKPIs() {
      KPIAggregationService.getKPIs().then(function(data) {
        vm.kpis = data;
        vm.loading = false;
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard data';
        vm.loading = false;
      });
    }
    loadKPIs();
    const refreshInterval = $interval(loadKPIs, 300000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();