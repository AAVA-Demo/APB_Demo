(function() {
  'use strict';
  angular.module('creditCardApp').controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
    const vm = this;
    vm.kpis = {};
    vm.loading = true;

    function loadKpis() {
      vm.loading = true;
      KpiAggregationService.getKpis().then(kpis => {
        vm.kpis = kpis;
        vm.loading = false;
      }).catch(() => {
        vm.loading = false;
      });
    }

    loadKpis();
    const refreshInterval = $interval(loadKpis, 60000);
    $scope.$on('$destroy', function() {
      if (refreshInterval) {
        $interval.cancel(refreshInterval);
      }
    });
  }]);
})();