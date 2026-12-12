(function() {
  'use strict';
  angular.module('creditCardApp').controller('dashboardController', ['kpiAggregationService', 'dataRefreshService', '$scope', function(kpiAggregationService, dataRefreshService, $scope) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;
    vm.error = null;
    vm.loadKPIs = function() {
      vm.loading = true;
      kpiAggregationService.aggregateKPIs().then(function(kpis) {
        vm.kpis = kpis;
        vm.loading = false;
        $scope.$apply();
      }).catch(function(error) {
        vm.error = 'Failed to load dashboard KPIs. Please try again.';
        vm.loading = false;
        $scope.$apply();
      });
    };
    vm.loadKPIs();
    dataRefreshService.startPolling(vm.loadKPIs, 30000);
    $scope.$on('$destroy', function() {
      dataRefreshService.stopPolling();
    });
  }]);
})();