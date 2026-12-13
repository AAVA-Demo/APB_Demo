(function() {
  'use strict';
  angular.module('creditCardApp')
    .controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
      const vm = this;
      vm.kpiData = {};
      vm.loading = true;
      vm.error = null;
      function loadKpiData() {
        vm.loading = true;
        KpiAggregationService.getKpiData().then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        }).catch(function(err) {
          vm.error = 'Failed to load KPI data. Please try again.';
          vm.loading = false;
        });
      }
      loadKpiData();
      const refreshInterval = $interval(loadKpiData, 60000);
      $scope.$on('$destroy', function() {
        $interval.cancel(refreshInterval);
      });
    }]);
})();