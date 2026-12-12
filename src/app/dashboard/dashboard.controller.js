(function() {
  'use strict';
  angular.module('creditCardDashboard')
    .controller('DashboardController', ['KpiAggregationService', '$scope', '$interval', function(KpiAggregationService, $scope, $interval) {
      var vm = this;
      vm.kpiData = null;
      vm.loading = true;
      vm.loadKpiData = function() {
        vm.loading = true;
        KpiAggregationService.getKpiData().then(function(data) {
          vm.kpiData = data;
          vm.loading = false;
        }).catch(function(error) {
          vm.loading = false;
          console.error('Failed to load KPI data', error);
        });
      };
      vm.loadKpiData();
      var refreshInterval = $interval(vm.loadKpiData, 30000);
      $scope.$on('$destroy', function() {
        if (refreshInterval) {
          $interval.cancel(refreshInterval);
        }
      });
    }]);
})();